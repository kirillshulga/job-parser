type LogLevel = "INFO" | "WARN" | "ERROR"

function formatLine(level: LogLevel, message: string) {
    const timestamp = new Date().toISOString()
    return `[${timestamp}] ${level} ${message}`
}

export const logger = {
    info(message: string) {
        console.log(formatLine("INFO", message))
    },
    warn(message: string) {
        console.warn(formatLine("WARN", message))
    },
    error(message: string, error?: unknown) {
        console.error(formatLine("ERROR", message))
        if (error instanceof Error) {
            console.error(error.stack ?? error.message)
        } else if (error !== undefined) {
            console.error(error)
        }
    }
}
