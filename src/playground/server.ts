import net from "node:net";

const server = net.createServer();

server.on("connection", (socket) => {
  let count = 0;

  socket.on("data", (data) => {
    count++;

    console.log(`Event #${count}`);
    console.log(`Bytes: ${data.length}`);
    console.log(JSON.stringify(data.toString()));
    console.log("----------------");
  });
});

server.listen(3000);
