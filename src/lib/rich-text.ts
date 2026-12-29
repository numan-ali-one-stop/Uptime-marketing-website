/** Strips `**bold**` and `[text](href)` markup to plain text, e.g. for JSON-LD. */
export function plainText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}
