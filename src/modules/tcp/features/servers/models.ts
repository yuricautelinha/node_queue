import net from "node:net";

export type StartServerHandler =
  (dependencies: StartServerHandlerDependencies) => void;

export type OnServerConnectionHandler =
  (dependencies: StartServerHandlerDependencies) =>
    (socket: net.Socket) => void;

export type OnSocketCloseHandler =
  (dependencies: OnSocketCloseHandlerDependencies) =>
    () => void;

type ParseContentLength = (chunk: Buffer) => OnStartServerHandlerContentLength | undefined;

type StartServerHandlerOnSocketDataDependencies =
  OnStartServerHandlerConnection
  & { parseContentLength: ParseContentLength };

type OnSocketCloseHandlerDependencies =
  { id: string }
  & Pick<StartServerHandlerConnectionDependencies, "removeConnection" | "getConnectionsIds">;

interface OnStartServerHandlerContentLength {
  contentLength: number;
  bodyStart: number;
};

interface OnStartServerHandlerConnection {
  id: string;
  socket: net.Socket;
}

interface StartServerHandlerConnectionDependencies {
  addConnection: (socket: net.Socket) => OnStartServerHandlerConnection;
  removeConnection: (id: string) => void;
  getConnectionsIds: () => { connectionIds: string[]; };
}

interface StartServerHandlerDependencies {
  parseContentLength: ParseContentLength;
  connections: StartServerHandlerConnectionDependencies;
  onSocketData: (dependencies: StartServerHandlerOnSocketDataDependencies) =>
    (data: Buffer) => void;
}
