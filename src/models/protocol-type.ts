import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The API protocol. */
export const ProtocolType = {
  Websocket: "WEBSOCKET",
  Http: "HTTP",
} as const;
export type ProtocolType = (typeof ProtocolType)[keyof typeof ProtocolType] | (string & {});

export const protocolTypeSchema: EnumSchema<ProtocolType> = s.enumOf<ProtocolType>(ProtocolType);
