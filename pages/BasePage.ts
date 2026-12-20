import { Page } from "@playwright/test";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export abstract class BasePage {
  readonly header: Header;
  readonly footer: Footer;

  constructor(
    readonly page: Page,
    readonly path: string,
  ) {
    this.header = new Header(page);
    this.footer = new Footer(page);
  }

  async goto() {
    await this.page.goto(this.path); // resolved against baseURL
  }
}
