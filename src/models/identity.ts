import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Identity = {
  /** The source IP address of the TCP connection making the request to API Gateway. */
  sourceIp: string;
  /** The User Agent of the API caller. */
  userAgent: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitySchema: Schema<Identity> = s.object<Identity>(
  {
    sourceIp: s.string(),
    userAgent: s.string(),
    _keysMap: {
      sourceIp: "SourceIp",
      userAgent: "UserAgent",
    },
  },
  { additionalProperties: s.json() },
);
