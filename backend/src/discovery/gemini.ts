import type { GenerateContentParameters, GenerateContentResponse, GoogleGenAI } from "@google/genai";
import { EXTRACTION_SCHEMA, SYSTEM, emptyUsage, parseExtraction, userPrompt, type Researcher, type Usage } from "./schema.js";

/**
 * Motor Gemini (padrão): usa a API do Gemini, que tem nível gratuito.
 *
 * Duas chamadas por fonte:
 *  1. PESQUISA: o Gemini pesquisa no Google e abre as páginas dos editais (ferramentas googleSearch e urlContext)
 *     e escreve anotações com os dados e os links oficiais.
 *  2. ESTRUTURA: sem ferramentas, converte as anotações no JSON da plataforma (resposta com esquema).
 *
 * No Gemini a pesquisa não pode ser restrita a domínios: a garantia de "só sites oficiais" é o filtro de publicação
 * (publish.ts recusa qualquer bolsa cujo link não seja do site oficial da fonte).
 */

/** Usado só se não der para consultar a lista de modelos da chave (troque com GEMINI_MODEL). */
export const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";
/** Pesquisa no Google e leitura de páginas são recursos da versão v1beta da API. */
export const GEMINI_API_VERSION = "v1beta";

type ModelInfo = { name?: string; supportedActions?: string[] };

/**
 * Ordena os modelos Flash estáveis que ESTA chave pode usar, do mais recente ao mais antigo (ex.: gemini-3.8-flash,
 * gemini-2.5-flash), com as versões "lite" no fim como reserva. Fora: imagem, áudio, prévias e experimentais.
 * Evita depender de um nome fixo, que o Google troca com o tempo. O mais recente nem sempre tem cota gratuita:
 * por isso o motor desce a lista quando a cota de um modelo se esgota (ver geminiResearcher).
 */
export function rankFlashModels(models: ModelInfo[]): string[] {
  const names = models
    .filter((m) => (m.supportedActions ?? ["generateContent"]).includes("generateContent"))
    .map((m) => (m.name ?? "").replace(/^models\//, ""));
  const version = (n: string) => (n.match(/^gemini-([\d.]+)-/)?.[1] ?? "0").split(".").map(Number);
  const newestFirst = (a: string, b: string) => {
    const [va, vb] = [version(a), version(b)];
    for (let i = 0; i < Math.max(va.length, vb.length); i += 1) if ((va[i] ?? 0) !== (vb[i] ?? 0)) return (vb[i] ?? 0) - (va[i] ?? 0);
    return 0;
  };
  const flash = names.filter((n) => /^gemini-[\d.]+-flash$/.test(n)).sort(newestFirst);
  const lite = names.filter((n) => /^gemini-[\d.]+-flash-lite$/.test(n)).sort(newestFirst);
  return [...new Set([...flash, ...lite])];
}

/** O Flash estável mais recente (primeiro da lista), ou null. */
export function chooseFlashModel(models: ModelInfo[]): string | null {
  return rankFlashModels(models).find((n) => !n.endsWith("-lite")) ?? null;
}

/** Modelos a tentar, em ordem. Com GEMINI_MODEL definido, ele vem primeiro; os outros ficam de reserva. */
export async function pickGeminiModels(ai: GoogleGenAI, preferred?: string): Promise<string[]> {
  let ranked: string[] = [];
  try {
    const pager = await ai.models.list({ config: { pageSize: 100 } });
    const models: ModelInfo[] = [];
    for await (const m of pager) models.push(m);
    ranked = rankFlashModels(models);
  } catch {
    // Sem a lista: fica o padrão.
  }
  return [...new Set([...(preferred ? [preferred] : []), ...ranked, DEFAULT_GEMINI_MODEL])];
}

/** Compatibilidade: o primeiro modelo da lista. */
export async function pickGeminiModel(ai: GoogleGenAI): Promise<string> {
  return (await pickGeminiModels(ai))[0]!;
}

/** A cota gratuita de TODOS os modelos acabou (por hoje): não adianta seguir para as outras fontes. */
export class QuotaExhaustedError extends Error {
  constructor(public readonly models: string[]) {
    super(`cota do Gemini esgotada em todos os modelos (${models.join(", ")}); tente de novo amanhã ou ative o faturamento no Google AI Studio`);
    this.name = "QuotaExhaustedError";
  }
}

/** Uma chamada à API. Injetável para os testes (sem rede, sem custo). */
export type Generate = (params: GenerateContentParameters) => Promise<GenerateContentResponse>;

export function realGenerate(ai: GoogleGenAI): Generate {
  return (params) => ai.models.generateContent(params);
}

type Options = {
  model?: string;
  /** Modelos de reserva, em ordem: quando a cota de um acaba, o motor passa ao seguinte. */
  models?: string[];
  /** Avisado quando o motor troca de modelo (para as próximas execuções já começarem pelo que funciona). */
  onModelChange?: (model: string) => void;
  delayMs?: number;
  sleep?: (ms: number) => Promise<void>;
  /** Esperas de 30 s num 429 de limite POR MINUTO antes de trocar de modelo. */
  retries?: number;
};

const isRateLimited = (error: unknown) => {
  const status = (error as { status?: number; code?: number } | null)?.status ?? (error as { code?: number } | null)?.code;
  return status === 429 || /429|RESOURCE_EXHAUSTED|rate limit/i.test(error instanceof Error ? error.message : String(error));
};

/** 429 de cota DIÁRIA ou sem cota gratuita (limit: 0): esperar 30 s não resolve; passa logo ao próximo modelo. */
const isDailyOrNoQuota = (error: unknown) => /PerDay|per day|limit: ?0\b|free_tier.*limit.*\b0\b/i.test(error instanceof Error ? error.message : String(error));

function addUsage(total: Usage, response: GenerateContentResponse): Usage {
  const u = response.usageMetadata;
  return {
    ...total,
    inputTokens: total.inputTokens + (u?.promptTokenCount ?? 0) + (u?.toolUsePromptTokenCount ?? 0),
    outputTokens: total.outputTokens + (u?.candidatesTokenCount ?? 0) + (u?.thoughtsTokenCount ?? 0),
    requests: total.requests + 1
    // costUsd: 0 no nível gratuito. Com faturamento ativado no Google, o gasto aparece no painel do Google AI Studio.
  };
}

export function geminiResearcher(
  generate: Generate,
  { model, models, onModelChange, delayMs = 6000, sleep = (ms) => new Promise((r) => setTimeout(r, ms)), retries = 1 }: Options = {}
): Researcher {
  const chain = [...new Set([...(model ? [model] : []), ...(models ?? []), ...(model || models?.length ? [] : [DEFAULT_GEMINI_MODEL])])];
  let current = 0; // o modelo em uso vale para as fontes seguintes da mesma execução

  /**
   * Chama a API respeitando o limite do nível gratuito: pausa entre chamadas; num 429 por minuto espera e repete;
   * cota diária esgotada (ou sem cota gratuita) passa ao próximo modelo; sem modelos, QuotaExhaustedError.
   */
  const call = async (params: Omit<GenerateContentParameters, "model">) => {
    for (let attempt = 0; ; attempt += 1) {
      try {
        const response = await generate({ ...params, model: chain[current]! });
        await sleep(delayMs);
        return response;
      } catch (error) {
        if (!isRateLimited(error)) throw error;
        if (attempt < retries && !isDailyOrNoQuota(error)) {
          await sleep(30_000 * (attempt + 1));
          continue;
        }
        if (current + 1 >= chain.length) throw new QuotaExhaustedError(chain);
        current += 1;
        attempt = -1;
        onModelChange?.(chain[current]!);
      }
    }
  };

  return async (source, known, today) => {
    let usage = emptyUsage();

    // 1) Pesquisa e leitura das páginas.
    const research = await call({
      contents: `${userPrompt(source, known, today)}

Nesta etapa, NÃO escreva JSON. Escreva anotações em português, uma bolsa por bloco, com: nome, instituição, país de estudo, níveis,
áreas, nacionalidades aceitas, o que cobre, prazo exato (e o trecho do edital com a data), requisitos, documentos, idiomas e testes,
nota mínima, idade máxima, experiência, taxa de candidatura, modalidade e o ENDEREÇO EXATO da página oficial de onde veio cada dado.`,
      config: { systemInstruction: SYSTEM, tools: [{ googleSearch: {} }, { urlContext: {} }] }
    });
    usage = addUsage(usage, research);
    const notes = research.text?.trim() ?? "";
    if (!notes) return { scholarships: [], notes: "", usage, problem: "a pesquisa não devolveu texto" };

    // 2) Estrutura: anotações → JSON no formato da plataforma (sem ferramentas, com esquema).
    const structured = await call({
      contents: `Converta as anotações abaixo no JSON pedido. Use SÓ o que está nelas (não acrescente nada). Data de hoje: ${today}.
Bolsa sem prazo exato, sem link oficial de ${source.domains.join(" ou ")}, ou que nenhum país lusófono possa pedir: deixe de fora.

ANOTAÇÕES:
${notes}`,
      config: { systemInstruction: SYSTEM, responseMimeType: "application/json", responseJsonSchema: EXTRACTION_SCHEMA }
    });
    usage = addUsage(usage, structured);
    return { ...parseExtraction(structured.text ?? ""), usage };
  };
}
