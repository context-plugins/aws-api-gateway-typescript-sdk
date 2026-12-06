import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endpointDisplayContentResponseSchema,
  type EndpointDisplayContentResponse,
} from "./endpoint-display-content-response.js";
import { restEndpointIdentifierSchema, type RestEndpointIdentifier } from "./rest-endpoint-identifier.js";
import { statusExceptionSchema, type StatusException } from "./status-exception.js";
import { statusSchema, type Status } from "./status.js";
import {
  tryItStateVariantZjnfjdSchema,
  type TryItStateVariantZjnfjd,
} from "./try-it-state-variant-zjnfjd.js";

export type UpdateProductRestEndpointPageResponse = {
  displayContent?: EndpointDisplayContentResponse;
  /** The timestamp when the product REST endpoint page was last modified. */
  lastModified?: Date;
  /** The ARN of the product REST endpoint page. */
  productRestEndpointPageArn?: string;
  /** The product REST endpoint page identifier. */
  productRestEndpointPageId?: string;
  restEndpointIdentifier?: RestEndpointIdentifier;
  /** The status. */
  status?: Status;
  statusException?: StatusException;
  /** The try it state of a product REST endpoint page. */
  tryItState?: TryItStateVariantZjnfjd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProductRestEndpointPageResponseSchema: Schema<UpdateProductRestEndpointPageResponse> =
  s.object<UpdateProductRestEndpointPageResponse>(
    {
      displayContent: s.optional(s.lazy(() => endpointDisplayContentResponseSchema)),
      lastModified: s.optional(s.dateTime()),
      productRestEndpointPageArn: s.optional(s.string()),
      productRestEndpointPageId: s.optional(s.string()),
      restEndpointIdentifier: s.optional(s.lazy(() => restEndpointIdentifierSchema)),
      status: s.optional(s.lazy(() => statusSchema)),
      statusException: s.optional(s.lazy(() => statusExceptionSchema)),
      tryItState: s.optional(s.lazy(() => tryItStateVariantZjnfjdSchema)),
      _keysMap: {
        displayContent: "DisplayContent",
        lastModified: "LastModified",
        productRestEndpointPageArn: "ProductRestEndpointPageArn",
        productRestEndpointPageId: "ProductRestEndpointPageId",
        restEndpointIdentifier: "RestEndpointIdentifier",
        status: "Status",
        statusException: "StatusException",
        tryItState: "TryItState",
      },
    },
    { additionalProperties: s.json() },
  );
