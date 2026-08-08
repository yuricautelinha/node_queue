import { stringifyObject } from "../../../../helpers/index.js";
import { log, logError } from "../../../../lib/logs/index.js";
import { socketWrite } from "../../../helpers/index.js";
import type { OnSocketDataHandler } from "./models.js";

export const onSocketData: OnSocketDataHandler = function({
  id,
  socket,
  parseContentLength
}) {
  let buffer = Buffer.alloc(0);

  return (data) => {
    buffer = Buffer.concat([buffer, data]);

    while (true) {
      const contentLengthMetadata = parseContentLength(buffer);

      if (!contentLengthMetadata) {
        log("Invalid content length from", id);
        return;
      }

      const body = buffer.subarray(
        contentLengthMetadata.bodyStart,
        contentLengthMetadata.bodyStart + contentLengthMetadata.contentLength
      );

      if (body.length < contentLengthMetadata.contentLength) {
        log("Not enough data");
        return;
      }

      try {
        const message = JSON.parse(body.toString());

        socketWrite({ messages: ["Received complete message from ", id], socket });

        log("Received complete message from", id);

        log("Message", stringifyObject(message));
      } catch (error) {
        log("Invalid message from", id);

        socketWrite({ messages: ["Failed ", id], socket });

        logError("Could not parse message", error);
      } finally {
        log("Reset buffer");

        buffer = Buffer.alloc(0);
      }
    }
  }
}
