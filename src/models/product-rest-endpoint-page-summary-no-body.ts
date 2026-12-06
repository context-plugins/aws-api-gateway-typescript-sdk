import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { restEndpointIdentifierSchema, type RestEndpointIdentifier } from "./rest-endpoint-identifier.js";
import { statusExceptionSchema, type StatusException } from "./status-exception.js";
import { statusSchema, type Status } from "./status.js";
import {
  tryItStateVariantZjnfjdSchema,
  type TryItStateVariantZjnfjd,
} from "./try-it-state-variant-zjnfjd.js";

export type ProductRestEndpointPageSummaryNoBody = {
  /** The endpoint of the product REST endpoint page. */
  endpoint: string;
  /** The timestamp when the product REST endpoint page was last modified. */
  lastModified: Date;
  /** The operation name of the product REST endpoint. */
  operationName?: string;
  /** The ARN of the product REST endpoint page. */
  productRestEndpointPageArn: string;
  /** The product REST endpoint page identifier. */
  productRestEndpointPageId: string;
  restEndpointIdentifier: RestEndpointIdentifier;
  /** The status. */
  status: Status;
  statusException?: StatusException;
  /** The try it state of a product REST endpoint page. */
  tryItState: TryItStateVariantZjnfjd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productRestEndpointPageSummaryNoBodySchema: Schema<ProductRestEndpointPageSummaryNoBody> =
  s.object<ProductRestEndpointPageSummaryNoBody>(
    {
      endpoint: s.string(),
      lastModified: s.dateTime(),
      operationName: s.optional(s.string()),
      productRestEndpointPageArn: s.string(),
      productRestEndpointPageId: s.string(),
      restEndpointIdentifier: restEndpointIdentifierSchema,
      status: statusSchema,
      statusException: s.optional(s.lazy(() => statusExceptionSchema)),
      tryItState: tryItStateVariantZjnfjdSchema,
      _keysMap: {
        endpoint: "Endpoint",
        lastModified: "LastModified",
        operationName: "OperationName",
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
