import { test, expect } from "../../fixtures";

test.describe("Home page", () => {
  test("has title", async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.page).toHaveTitle(/Playwright/);
  });

  test("get started link opens Installation", async ({ homePage }) => {
    await homePage.goto();
    await homePage.clickGetStarted();
    await expect(
      homePage.page.getByRole("heading", { name: "Installation" }),
    ).toBeVisible();
  });
});
