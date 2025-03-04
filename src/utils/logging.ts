const PLUGIN_NAME = chrome.runtime.getManifest().name;

const debugLog = (logFn: (...args: any[]) => void, prefix: string, ...args: any[]) =>
  logFn(`[${PLUGIN_NAME}] ${prefix.padEnd(9)} |`, ...args);

/**
 * Appendix logging
 */
export const aLog = (...args: any[]) => debugLog(console.log, "", ...args);

/**
 * Success logging
 */
export const sLog = (...args: any[]) => debugLog(console.log, `\uD83D\uDFE2 DONE`, ...args);

/**
 * Error logging
 */
export const eLog = (...args: any[]) =>
  debugLog(console.error, `\uD83D\uDD34 ERROR`, ...args);

/**
 * Info logging
 */
export const iLog = (...args: any[]) => debugLog(console.log, `\u26AA INFO`, ...args);

/**
 * Warning log
 */
export const wLog = (...args: any[]) => debugLog(console.warn, `\uD83D\uDFE0 WARN`, ...args);

/**
 * Verbose table
 */
export const vTable = (tableData: any, props?: string[]) => console.table(tableData, props);
