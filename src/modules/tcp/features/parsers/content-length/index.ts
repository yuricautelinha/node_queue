import { log } from "../../../../../lib/logs/index.js";
import { END_OF_HEADER } from "./constants.js";
import type { ParserContentLength } from "./models.js";
import { getContentLengthUnparsedHeader, getContentLengthUnparsedValue, getContentLengthValue, getHeaderEnd } from "./services/index.js";

export function parseContentLength(chunk: Buffer): ParserContentLength | undefined {
  const headerEnd = getHeaderEnd(chunk);

  if (!headerEnd) {
    log("Header not found");
    return undefined;
  }

  const contentLengthUnparsedHeader = getContentLengthUnparsedHeader(chunk, headerEnd);

  if (!contentLengthUnparsedHeader) {
    log("Content length header not found");
    return undefined;
  }

  const contentLengthUnparsedValue = getContentLengthUnparsedValue(contentLengthUnparsedHeader);

  if (!contentLengthUnparsedValue) {
    log("Content length value not found");
    return undefined;
  }

  const contentLengthValue = getContentLengthValue(contentLengthUnparsedValue);

  if (!contentLengthValue) {
    log("Invalid content length");
    return undefined;
  }

  return {
    contentLength: contentLengthValue,
    bodyStart: headerEnd + END_OF_HEADER.length
  };
};
