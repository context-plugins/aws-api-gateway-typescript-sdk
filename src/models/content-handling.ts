import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to handle request payload content type conversions. Supported values are
 * CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors: If this property is not
 * defined, the request payload will be passed through from the method request to integration
 * request without modification, provided that the passthroughBehavior is configured to support
 * payload pass-through.
 */
export const ContentHandling = {
  ConvertToBinary: "CONVERT_TO_BINARY",
  ConvertToText: "CONVERT_TO_TEXT",
} as const;
export type ContentHandling = (typeof ContentHandling)[keyof typeof ContentHandling] | (string & {});

export const contentHandlingSchema: EnumSchema<ContentHandling> = s.enumOf<ContentHandling>(ContentHandling);
