import type { Page, Locator } from "playwright"
import { JobbankConfig } from "../config/jobbank.config.js"
import { JobbankLocators } from "../locators/jobbank.locators.js"

export class JobbankPage {
    private readonly page: Page
    readonly searchInput: Locator
    readonly results: Locator

    constructor(page: Page) {
        this.page = page
        this.searchInput = this.page.locator(JobbankLocators.searchInput)
        this.results = this.page.locator(JobbankLocators.results)
    }

    async open() {
        await this.page.goto(JobbankConfig.urls.search)
    }

    async search(text: string) {
        await this.searchInput.fill(text)
        await this.searchInput.press("Enter")
    }

    async waitForResults() {
        await this.page.waitForSelector(JobbankLocators.results, {
            timeout: JobbankConfig.timeouts.resultsMs
        })
    }
}
