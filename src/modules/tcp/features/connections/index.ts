import net from "node:net";
import crypt from "node:crypto";
import { buildIdArray } from "../../../../helpers/index.js";
import type { Connection } from "./models.js";

const connections: Connection[] = [];

export const getConnectionsIds = (): { connectionIds: string[] } => ({
  connectionIds: buildIdArray(connections)
});

export const getConnectionById = (id: string): Connection | undefined =>
  connections.find(connection => connection.id === id);

export function addConnection(socket: net.Socket): Connection {
  const connection: Connection = {
    id: crypt.randomUUID(),
    socket
  };

  connections.push(connection);

  return connection;
}

export const removeConnection = (id: string): Connection | undefined =>
  connections.splice(getConnectionsIds().connectionIds.indexOf(id), 1)[0];
