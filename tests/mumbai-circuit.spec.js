import { test, expect } from "@playwright/test";

test("menu and briefing load without browser errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./?e2e=1", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toContainText("MUMBAI");
  await expect(page.locator("#world")).toBeVisible();
  await page.locator("#riderName").fill("Test Rider");
  await page.getByRole("button", { name: /START RACE/i }).click();
  await expect(page.locator("#briefing")).toBeVisible();
  await expect(page.locator("#briefing")).toContainText("420 metres");
  expect(errors).toEqual([]);
});

test("countdown, race HUD, pause and resume work", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./?e2e=1", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /START RACE/i }).click();
  await page.getByRole("button", { name: /ENTER GRID/i }).click();
  await expect(page.locator("#hud")).toBeVisible();
  await expect(page.locator("#countdown")).toBeHidden({ timeout: 7000 });
  await expect(page.locator("#pauseRace")).toBeVisible({ timeout: 2000 });
  await page.getByRole("button", { name: "Pause race" }).click();
  await expect(page.locator("#pause")).toBeVisible();
  await page.getByRole("button", { name: /RESUME/i }).click();
  await expect(page.locator("#hud")).toBeVisible();
  expect(errors).toEqual([]);
});

test("a complete race can finish and restart cleanly", async ({ page }) => {
  test.setTimeout(45000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./?e2e=1", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /START RACE/i }).click();
  await page.getByRole("button", { name: /ENTER GRID/i }).click();
  await expect(page.locator("#countdown")).toBeHidden({ timeout: 7000 });
  await expect(page.locator("#pauseRace")).toBeVisible({ timeout: 2000 });
  await page.keyboard.down("w");
  await expect(page.locator("#results")).toBeVisible({ timeout: 30000 });
  await page.keyboard.up("w");
  await expect(page.locator("#resultTitle")).toContainText("VICTORY");
  await expect(page.locator("#resultLap")).toHaveText("420 M");
  await expect(page.locator("#resultTime")).not.toHaveText("00:00.00");
  await page.getByRole("button", { name: /RACE AGAIN/i }).click();
  await expect(page.locator("#countdown")).toBeVisible();
  expect(errors).toEqual([]);
});

test("mobile landscape exposes touch controls", async ({ page, isMobile }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("./?e2e=1", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /START RACE/i }).click();
  await page.getByRole("button", { name: /ENTER GRID/i }).click();
  await expect(page.locator("#countdown")).toBeHidden({ timeout: 7000 });
  await expect(page.locator("#pauseRace")).toBeVisible({ timeout: 2000 });
  await expect(page.locator(".touch-controls")).toBeVisible();
  await expect(page.locator('[data-control="left"]')).toBeVisible();
  await expect(page.locator('[data-control="throttle"]')).toBeVisible();
});
