import { test, expect } from "@playwright/test";

test("page utama LUNAE terbuka", async ({ page }) => {
  await page.goto("/");

  // LUNAE hantar pelawat ke /en atau /ms ikut bahasa browser
  await expect(page).toHaveURL(/\/(en|ms)/);

  // tajuk tab browser mesti ada nama LUNAE
  await expect(page).toHaveTitle(/LUNAE/);
});
