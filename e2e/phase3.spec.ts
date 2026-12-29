import { expect, test } from "./fixtures";

test.describe("busca compartilhável", () => {
  test("filtros vão para a URL, o link restaura a busca e 'voltar' funciona", async ({ page, api: _api }) => {
    await page.goto("/scholarships");
    await page.getByLabel("Buscar bolsas").fill("Mestrado");
    await expect(page).toHaveURL(/\/scholarships\?q=Mestrado$/);
    await page.getByText("Filtros e ordenação").click();
    await page.getByLabel("Ordenar por").selectOption("title");
    await expect(page).toHaveURL(/q=Mestrado&sort=title$/);

    const chips = page.getByRole("list", { name: "Filtros ativos" });
    await expect(chips.getByRole("button")).toHaveText(["“Mestrado”", "Ordem: título"]);

    // Abrir o mesmo link numa aba nova reproduz a busca.
    const shared = await page.context().newPage();
    await shared.goto(page.url());
    await expect(shared.getByLabel("Buscar bolsas")).toHaveValue("Mestrado");
    await expect(shared.getByLabel("Ordenar por")).toHaveValue("title");
    await shared.close();

    await page.goBack();
    await expect(page).toHaveURL(/\/scholarships\?q=Mestrado$/);
    await expect(page.getByLabel("Ordenar por")).toHaveValue("deadline");

    await chips.getByRole("button", { name: "Remover filtro: “Mestrado”" }).click();
    await expect(page).toHaveURL(/\/scholarships$/);
    await expect(page.getByLabel("Buscar bolsas")).toHaveValue("");
  });
});

test.describe("idiomas", () => {
  test("trocar para inglês vale para todo o site e fica guardado", async ({ page, api: _api }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await page.getByRole("group", { name: "Idioma" }).first().getByRole("button", { name: "EN · English" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("From where you are to where you want to be.");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page.goto("/scholarships/amostra-001");
    await expect(page.getByRole("heading", { name: "Required documents" })).toBeVisible();
    await expect(page.getByText("Scholarship details are shown as published, in Portuguese.")).toBeVisible();
    await expect(page).toHaveTitle(/ZarpaScholar/);

    await page.goto("/profile");
    await expect(page.getByRole("navigation", { name: "Profile steps" }).getByRole("button", { name: /Finances/ })).toBeVisible();
    await expect(page.getByRole("combobox", { name: "Nationality (or nationalities)" })).toBeVisible();
    await expect(page.getByLabel("Country you live in now").getByRole("option", { name: "Mozambique" })).toBeAttached();

    await page.getByRole("button", { name: "PT · Português" }).first().click();
    await expect(page.getByRole("button", { name: "Salvar e continuar" })).toBeVisible();
    await expect(page.getByLabel("País onde mora hoje").getByRole("option", { name: "Moçambique" })).toBeAttached();
  });
});

test.describe("formulários", () => {
  test("o perfil não perde o que foi digitado ao sair da página sem salvar", async ({ page, api }) => {
    await api.put("/profile", { nationalities: ["AO"] });
    await page.goto("/profile");
    await page.getByRole("combobox", { name: "Nacionalidade(s)" }).selectOption("PT");
    await expect(page.getByText("Há alterações não salvas.")).toBeVisible();

    await page.getByRole("navigation", { name: "Área do estudante" }).getByRole("link", { name: "Bolsas" }).click();
    await expect(page).toHaveURL(/\/scholarships$/);
    await page.getByRole("navigation", { name: "Área do estudante" }).getByRole("link", { name: "Perfil" }).click();

    await expect(page.getByText(/Recuperamos o que você tinha digitado/)).toBeVisible();
    await expect(page.getByRole("list", { name: "Escolhidos em Nacionalidade(s)" })).toContainText("Portugal");
    await page.getByRole("button", { name: "Salvar e continuar" }).click();
    await expect(page.getByText("Etapa 2 de 6")).toBeVisible();
    await page.reload();
    await expect(page.getByText(/Recuperamos/)).toHaveCount(0);
    await expect(page.getByRole("list", { name: "Escolhidos em Nacionalidade(s)" })).toContainText("Portugal");
  });

  test("login: erros com foco no primeiro campo", async ({ page, api: _api }) => {
    await page.goto("/login");
    await page.getByRole("button", { name: "Entrar" }).click();
    await expect(page.getByLabel("E-mail")).toBeFocused();
    await expect(page.getByLabel("E-mail")).toHaveAttribute("aria-invalid", "true");
  });
});

test("anexos: envia, baixa o mesmo arquivo, recusa conteúdo falso e remove", async ({ page, api }) => {
  await api.post("/applications", { scholarshipId: "amostra-005" });
  await page.goto("/applications/amostra-005");
  const input = page.getByLabel("Arquivo para “Carta curta”");

  // Recusado já no navegador (extensão/tipo).
  await input.setInputFiles({ name: "programa.exe", mimeType: "application/x-msdownload", buffer: Buffer.from("MZ") });
  await expect(page.getByRole("alert").filter({ hasText: "Tipo de arquivo não aceito" })).toBeVisible();

  // Parece PDF pelo nome, mas o conteúdo não é: o SERVIDOR recusa.
  await input.setInputFiles({ name: "disfarçado.pdf", mimeType: "application/pdf", buffer: Buffer.from("MZ executável") });
  await expect(page.getByRole("alert").filter({ hasText: "não é PDF, JPG, PNG nem DOCX válido" })).toBeVisible();

  const content = Buffer.from("%PDF-1.4\nCarta de teste\n%%EOF");
  await input.setInputFiles({ name: "carta.pdf", mimeType: "application/pdf", buffer: content });
  const link = page.getByRole("link", { name: /^Baixar carta\.pdf/ });
  await expect(link).toBeVisible();

  // Continua lá depois de recarregar (está no servidor) e baixa idêntico.
  await page.reload();
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: /^Baixar carta\.pdf/ }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("carta.pdf");
  const { readFile } = await import("node:fs/promises");
  expect((await readFile((await file.path())!)).equals(content)).toBe(true);

  await page.getByRole("button", { name: "Remover arquivo" }).click();
  await expect(page.getByRole("link", { name: /^Baixar carta\.pdf/ })).toHaveCount(0);
  await page.reload();
  await expect(page.getByText("Anexar arquivo")).toBeVisible();
});

test("robots.txt e sitemap.xml", async ({ request, api: _api }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain("Disallow: /applications");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  expect(xml).toContain("/scholarships/amostra-001");
  expect(xml).toContain("/privacy");
  // 5 páginas fixas + 6 bolsas, em português e em inglês.
  expect(xml.match(/<url>/g)).toHaveLength(22);
});

test("cabeçalhos de segurança em produção", async ({ request, api: _api }) => {
  const res = await request.get("/");
  const h = res.headers();
  // O navegador só fala com o próprio site (/api é repassado ao backend): nenhuma outra origem liberada.
  expect(h["content-security-policy"]).toContain("connect-src 'self';");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("senha: oculta por padrão, botão de olho mostra e oculta (inclusive pelo teclado)", async ({ page, api: _api }) => {
  await page.goto("/register");
  const password = page.getByLabel("Senha", { exact: true });
  await password.fill("minhaSenhaForte");
  await expect(password).toHaveAttribute("type", "password");
  await page.keyboard.press("Tab");
  const toggle = page.getByRole("button", { name: "Mostrar senha" });
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Space");
  await expect(password).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Criar conta gratuita" }).click();
  await expect(password).toHaveAttribute("type", "password");
});
