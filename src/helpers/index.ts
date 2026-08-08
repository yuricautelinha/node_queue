import type { ObjectWithId } from "./models.js";

export const get = <T, K extends keyof T>(key: K) => (obj: T): T[K] => obj[key];

export const buildIdArray = <T>(arr: ObjectWithId<T>[]): string[] => arr.map(get("id"));

export const stringifyObject = <T>(obj: T): string => JSON.stringify(obj, null, 2);

export const isString = (value: unknown): value is string =>
  typeof value === "string";

export const arrayIsString = (value: unknown[]): value is string[] =>
  Array.isArray(value) && value.every(isString);

export const tupleIsString = (value: [unknown, unknown]): value is [string, string] =>
  Array.isArray(value) && value.every(isString);
