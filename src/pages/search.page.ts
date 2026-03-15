import type { Page, Locator } from "playwright"

export class SearchPage {
    private readonly page: Page
    readonly searchInput: Locator
    readonly results: Locator

    constructor(page: Page) {
        this.page = page
        this.searchInput = this.page.locator('#searchString')
        this.results = this.page.locator('.resultJobItem')
    }

    async open() {
        await this.page.goto("https://www.jobbank.gc.ca/jobsearch/jobsearch")
    }

    async search(text: string) {
        await this.searchInput.fill(text)
        await this.searchInput.press("Enter")
    }
}
