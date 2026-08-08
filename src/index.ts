import {
  startServer,
  addConnection,
  getConnectionsIds,
  removeConnection,
  parseContentLength,
  onSocketData
} from "./modules/index.js";

startServer({
  connections: {
    addConnection,
    getConnectionsIds,
    removeConnection,
  },
  parseContentLength,
  onSocketData
});
