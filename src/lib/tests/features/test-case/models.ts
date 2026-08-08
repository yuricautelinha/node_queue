export type Fn = () => void

export interface Execution {
  description: string;
  fn: Fn;
}

export interface ExecuteTestsQueues {
  afterEachFns: Execution[];
  beforeEachFns: Execution[];
};
