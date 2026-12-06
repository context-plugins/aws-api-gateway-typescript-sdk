import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportResponse = {
  /**
   * The content-type header value in the HTTP response. This will correspond to a valid 'accept'
   * type in the request.
   */
  contentType?: string;
  /** The content-disposition header value in the HTTP response. */
  contentDisposition?: string;
  /** The binary blob response to GetExport, which contains the export. */
  body?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportResponseSchema: Schema<ExportResponse> = s.object<ExportResponse>(
  {
    contentType: s.optional(s.string()),
    contentDisposition: s.optional(s.string()),
    body: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
