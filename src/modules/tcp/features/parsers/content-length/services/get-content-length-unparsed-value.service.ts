import { isString } from "../../../../../../helpers/index.js";
import type { TupleContentLengthUnparsed } from "../models.js";

export type GetContentLengthUnparsedValue =
  (contentLengthUnparsedHeader: TupleContentLengthUnparsed) => string | undefined;

export const getContentLengthUnparsedValue: GetContentLengthUnparsedValue =
  function(contentLengthUnparsedHeader) {
    const contentLengthUnparsedValue = contentLengthUnparsedHeader[1];

    return isString(contentLengthUnparsedValue)
      ? contentLengthUnparsedValue
      : undefined;
  }
