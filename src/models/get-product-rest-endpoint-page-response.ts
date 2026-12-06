import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endpointDisplayContentResponseSchema,
  type EndpointDisplayContentResponse,
} from "./endpoint-display-content-response.js";
import { restEndpointIdentifierSchema, type RestEndpointIdentifier } from "./rest-endpoint-identifier.js";
import { statusExceptionSchema, type StatusException } from "./status-exception.js";
import {
  statusGetProductRestEndpointPageResponseSchema,
  type StatusGetProductRestEndpointPageResponse,
} from "./status-get-product-rest-endpoint-page-response.js";
import { tryItStateSchema, type TryItState } from "./try-it-state.js";

export type GetProductRestEndpointPageResponse = {
  displayContent?: EndpointDisplayContentResponse;
  /** The timestamp when the product REST endpoint page was last modified. */
  lastModified?: Date;
  /** The ARN of the product REST endpoint page. */
  productRestEndpointPageArn?: string;
  /** The product REST endpoint page identifier. */
  productRestEndpointPageId?: string;
  /** The raw display content of the product REST endpoint page. */
  rawDisplayContent?: string;
  restEndpointIdentifier?: RestEndpointIdentifier;
  /** The status of the product REST endpoint page. */
  status?: StatusGetProductRestEndpointPageResponse;
  statusException?: StatusException;
  /** The try it state. */
  tryItState?: TryItState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProductRestEndpointPageResponseSchema: Schema<GetProductRestEndpointPageResponse> =
  s.object<GetProductRestEndpointPageResponse>(
    {
      displayContent: s.optional(s.lazy(() => endpointDisplayContentResponseSchema)),
      lastModified: s.optional(s.dateTime()),
      productRestEndpointPageArn: s.optional(s.string()),
      productRestEndpointPageId: s.optional(s.string()),
      rawDisplayContent: s.optional(s.string()),
      restEndpointIdentifier: s.optional(s.lazy(() => restEndpointIdentifierSchema)),
      status: s.optional(s.lazy(() => statusGetProductRestEndpointPageResponseSchema)),
      statusException: s.optional(s.lazy(() => statusExceptionSchema)),
      tryItState: s.optional(s.lazy(() => tryItStateSchema)),
      _keysMap: {
        displayContent: "DisplayContent",
        lastModified: "LastModified",
        productRestEndpointPageArn: "ProductRestEndpointPageArn",
        productRestEndpointPageId: "ProductRestEndpointPageId",
        rawDisplayContent: "RawDisplayContent",
        restEndpointIdentifier: "RestEndpointIdentifier",
        status: "Status",
        statusException: "StatusException",
        tryItState: "TryItState",
      },
    },
    { additionalProperties: s.json() },
  );
