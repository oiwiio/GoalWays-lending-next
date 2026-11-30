import { expect, test } from "@playwright/test";

test("главная показывает заголовок и секции с данными", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Goal Ways");
  await expect(page.getByRole("heading", { name: "С чего можно начать" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Остались вопросы?" })).toBeVisible();
});

test("фильтр целей по категории", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Здоровье" }).click();
  await expect(page.getByRole("button", { name: "Здоровье" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByText("Пробежать 5 км без остановки")).toBeVisible();
  await expect(page.getByText("Выучить 500 английских слов")).toHaveCount(0);
});

test("вкладки шагов переключают текст", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "2" }).click();
  await expect(page.getByRole("heading", { name: "02 - Доверь план ИИ" })).toBeVisible();
});

test("FAQ раскрывается", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Как установить APK?").click();
  await expect(page.getByText("разрешите установку из неизвестных источников")).toBeVisible();
});

test("мок-API отдаёт цели и умеет падать", async ({ request }) => {
  const ok = await request.get("/api/goals?delay=0");
  expect((await ok.json()).length).toBe(8);
  expect((await request.get("/api/goals?fail=1&delay=0")).status()).toBe(500);
});
