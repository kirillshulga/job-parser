import { JobbankPage } from "../pages/jobbank.page.js"
import type { JobbankResult } from "../models/jobbank-result.js"
import { JobbankLocators } from "../locators/jobbank.locators.js"
import { logger } from "../utils/logger.js"

export class JobbankParser {

    async parse(page: JobbankPage): Promise<JobbankResult[]> {

        const results = page.results

        const count = await results.count()
        logger.info(`Found ${count} result items`)

        const parsed: JobbankResult[] = []

        for (let i = 0; i < Math.min(count, 10); i++) {

            const item = results.nth(i)

            const title = await item.locator(JobbankLocators.title).innerText()
            const companyName = await item.locator(JobbankLocators.company).innerText()
            const location = await item.locator(JobbankLocators.location).innerText()
            const salary = await item.locator(JobbankLocators.salary).innerText()
            const publicationDate = await item.locator(JobbankLocators.date).innerText()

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
