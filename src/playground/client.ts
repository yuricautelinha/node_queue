import net from "node:net";

const socket = net.connect(3000);

socket.on("connect", () => {
  for (let i = 0; i < 100; i++) {
    socket.write(`message ${i}\n`);
  }
});
