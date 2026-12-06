import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The response transfer mode of the integration. */
export const ResponseTransferMode = {
  Buffered: "BUFFERED",
  Stream: "STREAM",
} as const;
export type ResponseTransferMode =
  | (typeof ResponseTransferMode)[keyof typeof ResponseTransferMode]
  | (string & {});

export const responseTransferModeSchema: EnumSchema<ResponseTransferMode> =
  s.enumOf<ResponseTransferMode>(ResponseTransferMode);
