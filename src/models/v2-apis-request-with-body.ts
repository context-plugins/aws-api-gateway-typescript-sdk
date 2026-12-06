import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2ApisRequestWithBody = {
  /** The OpenAPI definition. Supported only for HTTP APIs. */
  body: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisRequestWithBodySchema: Schema<V2ApisRequestWithBody> = s.object<V2ApisRequestWithBody>(
  {
    body: s.string(),
    _keysMap: {
      body: "Body",
    },
  },
  { additionalProperties: s.json() },
);
