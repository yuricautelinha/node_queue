import { testLog, logError } from "../../../../helpers/index.js";
import type { ExecuteTestsQueues, Execution, Fn } from "./models.js";

export const pushFnToQueue =
  (queue: Execution[]) =>
    (description: string, fn: Fn) => {
      queue.push({ description, fn });
    }

export const execute =
  (errorLogPrefix: string) =>
    ({ description, fn }: Execution): void => {
      try {
        fn()
      } catch (e) {
        testLog(errorLogPrefix, `${description}`);
        logError(e);
      }
    }

export const executeTest =
  ({ afterEachFns, beforeEachFns }: ExecuteTestsQueues) =>
    (test: Execution) => {
      try {
        beforeEachFns.forEach(execute("BEFORE EACH FAILURE ::"));

        test.fn();
        testLog("SUCCESS ::", test.description);

        afterEachFns.forEach(execute("AFTER EACH FAILURE ::"));
      } catch (e) {
        testLog("FAILURE ::", `${test.description}`);
        logError(e);
      }
    }
