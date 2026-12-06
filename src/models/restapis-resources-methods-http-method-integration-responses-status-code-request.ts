import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentHandlingVariantAyijchSchema,
  type ContentHandlingVariantAyijch,
} from "./content-handling-variant-ayijch.js";

export type RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequest = {
  /** Specifies the selection pattern of a put integration response. */
  selectionPattern?: string;
  /**
   * A key-value map specifying response parameters that are passed to the method response from the
   * back end. The key is a method response header parameter name and the mapped value is an
   * integration response header value, a static value enclosed within a pair of single quotes, or a
   * JSON expression from the integration response body. The mapping key must match the pattern of
   * method.response.header.{name}, where name is a valid and unique header name. The mapped
   * non-static value must match the pattern of integration.response.header.{name} or
   * integration.response.body.{JSON-expression}, where name mu
   */
  responseParameters?: Record<string, string>;
  /** Specifies a put integration response's templates. */
  responseTemplates?: Record<string, string>;
  /**
   * Specifies how to handle response payload content type conversions. Supported values are
   * CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors: If this property is not
   * defined, the response payload will be passed through from the integration response to the
   * method response without modification.
   */
  contentHandling?: ContentHandlingVariantAyijch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestSchema: Schema<RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequest> =
  s.object<RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequest>(
    {
      selectionPattern: s.optional(s.string()),
      responseParameters: s.optional(s.record(s.string(), s.string())),
      responseTemplates: s.optional(s.record(s.string(), s.string())),
      contentHandling: s.optional(s.lazy(() => contentHandlingVariantAyijchSchema)),
    },
    { additionalProperties: s.json() },
  );
