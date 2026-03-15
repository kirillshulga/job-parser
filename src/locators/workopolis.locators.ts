function XPathStrategy( locator: string) {
    return "xpath=" + locator
}
function CSSStrategy(locator: string) {
    return "css=" + locator
}
export const WorkopolisLocators = {
    searchInput: XPathStrategy("//label[contains(text(), 'Company')]/following-sibling::div[1]//input"),
    results: CSSStrategy('[data-testid="searchSerpJob"]'),
    title: CSSStrategy('[data-testid="searchSerpJobTitle"]'),
    company: CSSStrategy('[data-testid="companyName"]'),
    location: CSSStrategy('[data-testid="searchSerpJobLocation"]'),
    salary: CSSStrategy('[data-testid="salaryChip-0"]'),
    date: ""
} as const
