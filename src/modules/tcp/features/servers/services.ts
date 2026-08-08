import type { OnServerConnectionHandler, OnSocketCloseHandler } from "./models.js";
import { stringifyObject } from "../../../../helpers/index.js";
import { log } from "../../../../lib/logs/index.js";

export const onServerConnection: OnServerConnectionHandler = ({
  connections: {
    getConnectionsIds,
    addConnection,
    removeConnection,
  },
  parseContentLength,
  onSocketData
}) => (socket) => {
  const connection = addConnection(socket)

  log("New client connected", stringifyObject(getConnectionsIds()));

  socket.on("data", onSocketData({
    id: connection.id,
    socket: connection.socket,
    parseContentLength
  }));

  socket.on("close", onSocketClose({
    id: connection.id,
    removeConnection,
    getConnectionsIds
  }));
}

export const onSocketClose: OnSocketCloseHandler = ({
  id,
  getConnectionsIds,
  removeConnection,
}) => () => {
  removeConnection(id);
  log("Client disconnected", stringifyObject(getConnectionsIds()));
};
