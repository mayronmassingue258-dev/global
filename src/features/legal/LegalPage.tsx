import Link from "@/i18n/Link";
import { getLocale } from "@/i18n/server";

const OWNER = process.env.NEXT_PUBLIC_LEGAL_ENTITY || "[NOME DO RESPONSÁVEL — a preencher]";
const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "[E-MAIL DE CONTACTO — a preencher]";

type Section = [title: string, text: string];

/** RASCUNHO: descreve o que o sistema faz hoje. Rever com um jurista antes do lançamento público. */
const CONTENT = {
  privacy: {
    pt: ["Política de privacidade", [
      ["Quem é o responsável", `${OWNER}. Contacto: ${EMAIL}.`],
      ["Que dados guardamos", "Nome, e-mail, palavra-passe (apenas em forma cifrada irreversível), perfil académico, bolsas guardadas, candidaturas, rascunhos, documentos que anexar e relatos de erro que enviar."],
      ["Para que servem", "Criar e proteger a conta, avaliar a elegibilidade, recomendar bolsas e organizar candidaturas. Não vendemos dados."],
      ["Fornecedores", "Alojamento (Render), base de dados (Supabase) e envio de e-mail (Resend). Se usar “Procurar novas bolsas para mim”, partes do perfil (nacionalidade, residência, nível, área, destinos, idiomas e tipo de financiamento), sem nome nem e-mail, são enviadas a um serviço de IA (Google Gemini ou Anthropic) para pesquisar na web. Estes serviços podem tratar dados fora do seu país."],
      ["Cookies e armazenamento", "Usamos um cookie de sessão, um cookie de idioma e armazenamento temporário no navegador para não perder o que está a escrever."],
      ["Os seus direitos", "Na página Conta pode descarregar os seus dados e excluir a conta. Para corrigir ou fazer outros pedidos, contacte-nos."]
    ]],
    en: ["Privacy policy", [
      ["Who is responsible", `${OWNER}. Contact: ${EMAIL}.`],
      ["Data we store", "Name, email, password (only as an irreversible hash), academic profile, saved scholarships, applications, drafts, documents you attach and error reports you send."],
      ["Why we use it", "To create and protect your account, assess eligibility, recommend scholarships and organise applications. We do not sell data."],
      ["Providers", "Hosting (Render), database (Supabase) and email delivery (Resend). If you use the profile-based scholarship search, parts of your profile (nationality, residence, level, field, destinations, languages and funding need), without name or email, are sent to an AI service (Google Gemini or Anthropic) to search the web. These services may process data outside your country."],
      ["Cookies and storage", "We use a session cookie, a language cookie and temporary browser storage so you do not lose what you are typing."],
      ["Your rights", "On the Account page you can download your data and delete your account. For corrections or other requests, contact us."]
    ]]
  },
  terms: {
    pt: ["Termos de utilização", [
      ["O serviço", `ZarpaScholar é uma plataforma gratuita para estudantes, gerida por ${OWNER}.`],
      ["Informação sobre bolsas", "Confirme sempre prazos, critérios e condições na fonte oficial. Parte das bolsas é recolhida automaticamente e aparece como não verificada. Não garantimos elegibilidade nem aprovação."],
      ["A sua conta", "Forneça informação verdadeira, proteja a sua palavra-passe e envie apenas documentos que tenha o direito de usar."],
      ["Uso proibido", "Não é permitido aceder a dados de terceiros, sobrecarregar o serviço ou publicar conteúdo ilegal. Podemos suspender contas que o façam."],
      ["Contacto", EMAIL]
    ]],
    en: ["Terms of use", [
      ["The service", `ZarpaScholar is a free platform for students, run by ${OWNER}.`],
      ["Scholarship information", "Always confirm deadlines, criteria and conditions at the official source. Some scholarships are collected automatically and shown as unverified. We do not guarantee eligibility or approval."],
      ["Your account", "Provide truthful information, protect your password and only upload documents you have the right to use."],
      ["Prohibited use", "Do not access other people's data, overload the service or post illegal content. We may suspend accounts that do."],
      ["Contact", EMAIL]
    ]]
  }
} satisfies Record<string, Record<string, [string, Section[]]>>;

export async function LegalPage({ page }: { page: keyof typeof CONTENT }) {
  const [title, sections] = CONTENT[page][await getLocale()] as [string, Section[]];
  return (
    <main id="conteudo" className="container" style={{ maxWidth: 720, paddingBlock: "var(--space-10)" }}>
      <p><Link href="/">ZarpaScholar</Link></p>
      <h1>{title}</h1>
      {sections.map(([heading, text]) => (
        <section key={heading}>
          <h2 style={{ marginTop: "var(--space-8)", fontSize: "1.25rem" }}>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
    </main>
  );
}
