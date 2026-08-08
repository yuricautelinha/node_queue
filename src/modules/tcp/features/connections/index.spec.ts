import net from "node:net";
import { afterEach, expect, test, run } from "../../../../lib/tests/index.js";
import { addConnection, getConnectionById, getConnectionsIds, removeConnection } from "./index.js";

afterEach("Should remove all connections", () => {
  getConnectionsIds().connectionIds.forEach(removeConnection);
  expect(getConnectionsIds().connectionIds.length).toBe(0);
});

test("Should return an empty array when there are no connections", () => {
  expect(getConnectionsIds().connectionIds).toEquals([]);
});

test("Should return an array with the ids of the connections", () => {
  const connections = [];

  connections.push(addConnection({} as net.Socket));
  connections.push(addConnection({} as net.Socket));
  connections.push(addConnection({} as net.Socket));

  expect(removeConnection(connections[0]?.id ?? "")).toBe(connections[0]);

  const { connectionIds: savedConnectionIds } = getConnectionsIds();

  expect(savedConnectionIds.length).toBe(2);
  expect(getConnectionById(savedConnectionIds[0] ?? "")).toEquals(connections[1]);
  expect(getConnectionById(savedConnectionIds[1] ?? "")).toEquals(connections[2]);

  expect(getConnectionById(connections[0]?.id ?? "")).toBeUndefined();
  expect(getConnectionById(connections[3]?.id ?? "")).toBeUndefined();
});

test("Should return undefined", () => {
  expect(getConnectionById("")).toBeUndefined();
  expect(getConnectionById("1")).toBeUndefined();
  expect(getConnectionById(Math.random() * 10000 + "")).toBeUndefined();

  expect(removeConnection("")).toBeUndefined();
  expect(removeConnection("1")).toBeUndefined();
  expect(removeConnection(Math.random() * 10000 + "")).toBeUndefined();
});

run();
