export type GetContentLengthValue = (contentLengthUnparsedValue: string) => number | undefined;

export const getContentLengthValue: GetContentLengthValue =
  function(contentLengthUnparsedValue) {
    const contentLength = Number(contentLengthUnparsedValue);

    return isNaN(contentLength) ? undefined : contentLength;
  }
