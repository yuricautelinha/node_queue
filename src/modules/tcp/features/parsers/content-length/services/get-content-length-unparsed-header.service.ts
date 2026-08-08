import { tupleIsString } from "../../../../../../helpers/index.js";
import type { TupleContentLengthUnparsed, TupleMaybeContentLengthUnparsed } from "../models.js";
import { validateHeaderKeyIsContentLength } from "../validations.js";

export type GetContentLengthUnparsedHeader =
  (chunk: Buffer, headerEnd: number) => TupleContentLengthUnparsed | undefined;

export const getContentLengthUnparsedHeader: GetContentLengthUnparsedHeader =
  function(chunk, headerEnd) {
    const allHeaderWords = chunk
      .toString("utf-8", 0, headerEnd)
      .split(" ");

    const headerKey = allHeaderWords[0]?.toUpperCase();

    const maybeKeyValue: TupleMaybeContentLengthUnparsed =
      [headerKey, allHeaderWords[1]];

    return tupleIsString(maybeKeyValue)
      && validateHeaderKeyIsContentLength(maybeKeyValue)
      ? maybeKeyValue
      : undefined;
  }
