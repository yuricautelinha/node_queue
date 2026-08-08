import net from "node:net";

export interface Connection {
  id: string;
  socket: net.Socket;
}
