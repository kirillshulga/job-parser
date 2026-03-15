import { chromium } from "playwright"
import { SearchPage } from "../pages/search.page.js"
import { SearchParser } from "../parsers/search.parser.js"

async function main() {

    const browser = await chromium.launch({
        headless: false
    })

    const page = await browser.newPage()

    const searchPage = new SearchPage(page)

    await searchPage.open()

    await searchPage.search("software")

    await page.waitForTimeout(5000)

    const parser = new SearchParser()

    const results = await parser.parse(searchPage)

    console.log(results)

    await browser.close()
}

main()