import { addConnection, removeConnection, getConnectionsIds } from "./features/connections/index.js";
import { parseContentLength } from "./features/parsers/content-length/index.js";
import { onSocketData } from "./features/readers/index.js";
import { startServer } from "./features/servers/index.js";

startServer({
  connections: {
    addConnection,
    getConnectionsIds,
    removeConnection,
  },
  parseContentLength,
  onSocketData
});
