import net from "node:net";
import type { StartServerHandler } from "./models.js";
import { log } from "../../../../lib/logs/index.js";
import { onServerConnection } from "./services.js";

export const startServer: StartServerHandler = function({
  connections,
  parseContentLength,
  onSocketData
}) {
  const server = net.createServer();

  server.on("connection", onServerConnection({
    connections,
    parseContentLength,
    onSocketData
  }));

  server.listen(3000, () => {
    log("Server is running on port 3000");
  });
}
