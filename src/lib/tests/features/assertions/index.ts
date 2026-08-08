const toEquals = (a: unknown) => (b: unknown): void => {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(`Expected ${a} to equal ${b}`);
  };
}

const toBe = (a: unknown) => (b: unknown): void => {
  if (a !== b) {
    throw new Error(`Expected ${a} to be ${b}`);
  };
}

const toBeUndefined = (a: unknown) => (): void => {
  if (a !== undefined) {
    throw new Error(`Expected ${a} to be undefined`);
  };
}

export const expect = (value: unknown) => ({
  toEquals: toEquals(value),
  toBe: toBe(value),
  toBeUndefined: toBeUndefined(value)
});
