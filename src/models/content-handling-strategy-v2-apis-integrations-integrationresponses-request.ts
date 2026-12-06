import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to handle response payload content type conversions. Supported values are
 * CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors: CONVERT_TO_BINARY: Converts
 * a response payload from a Base64-encoded string to the corresponding binary blob.
 * CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string. If
 * this property is not defined, the response payload will be passed through from the integration
 * response to the route response or method response without modification.
 */
export const ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest = {
  ConvertToBinary: "CONVERT_TO_BINARY",
  ConvertToText: "CONVERT_TO_TEXT",
} as const;
export type ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest =
  | (typeof ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest)[keyof typeof ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest]
  | (string & {});

export const contentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequestSchema: EnumSchema<ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest> =
  s.enumOf<ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest>(
    ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest,
  );
