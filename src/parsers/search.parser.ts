import { SearchPage } from "../pages/search.page.js"
import type { SearchResult } from "../models/search-result.js"

export class SearchParser {

    async parse(page: SearchPage): Promise<SearchResult[]> {

        const results = page.results

        const count = await results.count()

        const parsed: SearchResult[] = []

        for (let i = 0; i < Math.min(count, 10); i++) {

            const item = results.nth(i)

            const title = await item.locator(".noctitle").innerText()
            const companyName = await item.locator(".business").innerText()
            const location = await item.locator(".location").innerText()
            const salary = await item.locator(".salary").innerText()
            const publicationDate = await item.locator(".date").innerText()

            parsed.push({
                title: title || "",
                companyName: companyName || "",
                location: location || "",
                salary: salary || "",
                publicationDate: publicationDate || "",
            })

        }

        return parsed
    }
}