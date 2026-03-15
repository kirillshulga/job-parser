import type { Locator } from "playwright"
import { WorkopolisPage } from "../pages/workopolis.page.js"
import type { WorkopolisResult } from "../models/workopolis-result.js"
import { WorkopolisLocators } from "../locators/workopolis.locators.js"
import { logger } from "../utils/logger.js"

export class WorkopolisParser {

    private async optionalText(locator: Locator) {
        const count = await locator.count()
        if (count === 0) {
            return ""
        }
        const text = await locator.first().textContent()
        return text?.trim() ?? ""
    }

    async parse(page: WorkopolisPage): Promise<WorkopolisResult[]> {

        const results = page.results

        const count = await results.count()
        logger.info(`Found ${count} result items`)

        const parsed: WorkopolisResult[] = []

        for (let i = 0; i < Math.min(count, 10); i++) {

            const item = results.nth(i)

            const title = await item.locator(WorkopolisLocators.title).innerText()
            const companyName = await item.locator(WorkopolisLocators.company).innerText()
            const location = await item.locator(WorkopolisLocators.location).innerText()
            const salary = await this.optionalText(item.locator(WorkopolisLocators.salary))

            let publicationDate = ""
            if (WorkopolisLocators.date) {
                publicationDate = await item.locator(WorkopolisLocators.date).innerText()
            }

            parsed.push({
                title: title || "No title",
                companyName: companyName || "No company name",
                location: location || "No location",
                salary: salary || "No salary",
                publicationDate: publicationDate || "No publication date",
            })

        }

        return parsed
    }
}
