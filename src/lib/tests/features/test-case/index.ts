import { testLog } from "../../../../helpers/index.js";
import type { Execution } from "./models.js";
import { pushFnToQueue, execute, executeTest } from "./services.js";

const testsFns: Execution[] = [];
const beforeAllFns: Execution[] = [];
const afterAllFns: Execution[] = [];
const beforeEachFns: Execution[] = [];
const afterEachFns: Execution[] = [];

export const test = pushFnToQueue(testsFns);
export const beforeEach = pushFnToQueue(beforeEachFns);
export const afterEach = pushFnToQueue(afterEachFns);

export function run() {
  testLog("Running tests");

  beforeAllFns.forEach(execute("BEFORE ALL FAILURE ::"));

  testsFns.forEach(executeTest({ afterEachFns, beforeEachFns }));

  afterAllFns.forEach(execute("AFTER ALL FAILURE ::"));
}


