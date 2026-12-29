import { expect, test } from "@playwright/test";

test("em inglês, o login leva de volta à área pedida em /en", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/en/profile");
  await expect(page).toHaveURL(/\/en\/login\?next=%2Fen%2Fprofile/);
  await page.goto("/scholarships");
  await expect(page).toHaveURL(/\/en\/scholarships/);
});

test("privacidade e termos abrem nos dois idiomas", async ({ page }) => {
  for (const [path, title] of [["/privacy", "Política de privacidade"], ["/terms", "Termos de utilização"], ["/en/privacy", "Privacy policy"], ["/en/terms", "Terms of use"]]) {
    await page.context().clearCookies();
    await page.goto(path!);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title!);
  }
});
