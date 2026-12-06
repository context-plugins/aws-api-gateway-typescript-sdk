import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to handle response payload content type conversions. Supported values are
 * CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors: If this property is not
 * defined, the response payload will be passed through from the integration response to the method
 * response without modification.
 */
export const ContentHandlingIntegrationResponse = {
  ConvertToBinary: "CONVERT_TO_BINARY",
  ConvertToText: "CONVERT_TO_TEXT",
} as const;
export type ContentHandlingIntegrationResponse =
  | (typeof ContentHandlingIntegrationResponse)[keyof typeof ContentHandlingIntegrationResponse]
  | (string & {});

export const contentHandlingIntegrationResponseSchema: EnumSchema<ContentHandlingIntegrationResponse> =
  s.enumOf<ContentHandlingIntegrationResponse>(ContentHandlingIntegrationResponse);
