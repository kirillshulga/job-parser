import { chromium } from "playwright"
import { WorkopolisPage } from "../pages/workopolis.page.js"
import { WorkopolisParser } from "../parsers/workopolis.parser.js"
import { logger } from "../utils/logger.js"

async function main() {
    let browser

    try {
        logger.info("Launching browser")
        browser = await chromium.launch({
            headless: true
        })

        const page = await browser.newPage()

        const searchPage = new WorkopolisPage(page)

        logger.info("Opening search page")
        await searchPage.open()

        logger.info("Submitting search query")
        await searchPage.search("software")

        logger.info("Waiting for results")
        await searchPage.waitForResults()

        const parser = new WorkopolisParser()

        logger.info("Parsing results")
        const results = await parser.parse(searchPage)

        logger.info(`Parsed ${results.length} results`)
        console.log(results)
    } catch (error) {
        logger.error("Run failed", error)
        process.exitCode = 1
    } finally {
        if (browser) {
            logger.info("Closing browser")
            await browser.close()
        }
    }
}

main()
