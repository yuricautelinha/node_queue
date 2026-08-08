import net from "node:net";
import type { ObjectWithId } from "./models.js";

export const get = <T, K extends keyof T>(key: K) => (obj: T): T[K] => obj[key];

export const buildIdArray = <T>(arr: ObjectWithId<T>[]): string[] => arr.map(get("id"));

export const stringifyObject = <T>(obj: T): string => JSON.stringify(obj, null, 2);

export function write({ messages, socket }: { messages: string | string[], socket: net.Socket }) {
  const ms = Array.isArray(messages) ? messages : [messages];
  socket.write(ms.join(" ").concat("\n"));
}

export function log(...messages: string[]) {
  console.log("[LOG] ::", ...messages);
}

export function testLog(...messages: string[]) {
  console.log("[TEST] ::", ...messages);
}

export function logError(...messages: unknown[]) {
  console.error("[ERROR] ::", ...messages);
}

export const isString = (value: unknown): value is string =>
  typeof value === "string";

export const arrayIsString = (value: unknown[]): value is string[] =>
  Array.isArray(value) && value.every(isString);

export const tupleIsString = (value: [unknown, unknown]): value is [string, string] =>
  Array.isArray(value) && value.every(isString);
