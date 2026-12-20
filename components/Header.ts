import { Page, Locator } from "@playwright/test";

export class Header {
  readonly root: Locator;
  readonly getStartedLink: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.root = page.locator("nav.navbar");
    this.getStartedLink = page.getByRole("link", { name: "Get Started" });
    this.searchButton = this.root.getByRole("button", { name: "Search" });
  }

  async openDocs(link: string) {
    await this.root.getByRole("link", { name: link }).click();
  }
}
