import { END_OF_HEADER } from "../constants.js";
import { validateHeaderExist } from "../validations.js";

export type GetHeaderEnd = (chunk: Buffer) => number | undefined;

export const getHeaderEnd: GetHeaderEnd = function(chunk) {
  const headerEnd = chunk.indexOf(END_OF_HEADER);

  return validateHeaderExist(headerEnd) ? headerEnd : undefined;
}
