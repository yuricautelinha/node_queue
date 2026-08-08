import net from "node:net";

export function socketWrite({ messages, socket }: { messages: string | string[], socket: net.Socket }) {
  const ms = Array.isArray(messages) ? messages : [messages];
  socket.write(ms.join(" ").concat("\n"));
}
