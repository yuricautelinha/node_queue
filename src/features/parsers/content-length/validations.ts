import { CONTENT_LENGTH_HEADER, NOT_FOUND } from "./constants.js";
import type { TupleContentLengthUnparsed, TupleMaybeContentLengthUnparsed } from "./models.js";

export const validateHeaderExist =
  (headerEnd: number) => headerEnd !== NOT_FOUND;

export const validateHeaderKeyIsContentLength =
  (maybeHeaderKey: TupleMaybeContentLengthUnparsed): maybeHeaderKey is TupleContentLengthUnparsed =>
    maybeHeaderKey[0] === CONTENT_LENGTH_HEADER
