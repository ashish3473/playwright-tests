import { Page, Locator } from "@playwright/test";

export class Footer {
  readonly root: Locator;

  constructor(page: Page) {
    this.root = page.locator("footer");
  }

  link(name: string): Locator {
    return this.root.getByRole("link", { name });
  }
}
