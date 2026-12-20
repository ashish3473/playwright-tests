import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly heroTitle: Locator;

  constructor(page: Page) {
    super(page, "/");
    this.heroTitle = page.locator("h1");
  }

  async clickGetStarted() {
    await this.header.getStartedLink.click();
  }
}
