function XPathStrategy( locator: string) {
    return "xpath=" + locator
}
function CSSStrategy( locator: string) {
    return "css=" + locator
}
export const JobbankLocators = {
    searchInput: XPathStrategy("//label[contains(text(), 'Keywords')]/following-sibling::input[1]"),
    results: CSSStrategy(".resultJobItem"),
    title: CSSStrategy(".noctitle"),
    company: CSSStrategy(".business"),
    location: CSSStrategy(".location"),
    salary: CSSStrategy(".salary"),
    date: CSSStrategy(".date")
} as const
