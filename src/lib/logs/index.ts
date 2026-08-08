export function log(...messages: string[]) {
  console.log("[LOG] ::", ...messages);
}

export function testLog(...messages: string[]) {
  console.log("[TEST] ::", ...messages);
}

export function logError(...messages: unknown[]) {
  console.error("[ERROR] ::", ...messages);
}
