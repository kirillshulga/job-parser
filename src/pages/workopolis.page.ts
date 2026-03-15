import type { Page, Locator } from "playwright"
import { WorkopolisConfig } from "../config/workopolis.config.js"
import { WorkopolisLocators } from "../locators/workopolis.locators.js"

export class WorkopolisPage {
    private readonly page: Page
    readonly searchInput: Locator
    readonly results: Locator

    constructor(page: Page) {
        this.page = page
        this.searchInput = this.page.locator(WorkopolisLocators.searchInput)
        this.results = this.page.locator(WorkopolisLocators.results)
    }

    async open() {
        await this.page.goto(WorkopolisConfig.urls.search)
    }

    async search(text: string) {
        await this.searchInput.fill(text)
        await this.searchInput.press("Enter")
    }

    async waitForResults() {
        await this.page.waitForSelector(WorkopolisLocators.results, {
            timeout: WorkopolisConfig.timeouts.resultsMs
        })
    }
}
