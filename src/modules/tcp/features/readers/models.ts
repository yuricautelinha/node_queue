import net from "node:net";

type OnSocketDataHandlerContentLength = {
  contentLength: number;
  bodyStart: number;
};

interface OnSocketDataHandlerDependencies {
   id: string;
   socket: net.Socket;
   parseContentLength: (chunk: Buffer) => OnSocketDataHandlerContentLength | undefined
}

export type OnSocketDataHandler =
  (dependencies: OnSocketDataHandlerDependencies) =>
  (data: Buffer) => void;
