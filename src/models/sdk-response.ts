import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SdkResponse = {
  /** The content-type header value in the HTTP response. */
  contentType?: string;
  /** The content-disposition header value in the HTTP response. */
  contentDisposition?: string;
  /** The binary blob response to GetSdk, which contains the generated SDK. */
  body?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sdkResponseSchema: Schema<SdkResponse> = s.object<SdkResponse>(
  {
    contentType: s.optional(s.string()),
    contentDisposition: s.optional(s.string()),
    body: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
