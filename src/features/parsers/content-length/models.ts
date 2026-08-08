import { CONTENT_LENGTH_HEADER } from "./constants.js";

export type ParserContentLength = {
  contentLength: number;
  bodyStart: number;
};

export type ContentLengthKey = typeof CONTENT_LENGTH_HEADER;
export type ContentLengthValue = number;

export type TupleContentLength = [ContentLengthKey, ContentLengthValue];
export type TupleContentLengthUnparsed = [ContentLengthKey, string];
export type TupleMaybeContentLengthUnparsed = [string | undefined, string | undefined];
