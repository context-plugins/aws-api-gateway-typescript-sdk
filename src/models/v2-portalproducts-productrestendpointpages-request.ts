import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointDisplayContentSchema, type EndpointDisplayContent } from "./endpoint-display-content.js";
import { restEndpointIdentifierSchema, type RestEndpointIdentifier } from "./rest-endpoint-identifier.js";
import {
  tryItStateV2PortalproductsProductrestendpointpagesRequestSchema,
  type TryItStateV2PortalproductsProductrestendpointpagesRequest,
} from "./try-it-state-v2-portalproducts-productrestendpointpages-request.js";

export type V2PortalproductsProductrestendpointpagesRequest = {
  displayContent?: EndpointDisplayContent;
  restEndpointIdentifier: RestEndpointIdentifier;
  /** The try it state of the product REST endpoint page. */
  tryItState?: TryItStateV2PortalproductsProductrestendpointpagesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalproductsProductrestendpointpagesRequestSchema: Schema<V2PortalproductsProductrestendpointpagesRequest> =
  s.object<V2PortalproductsProductrestendpointpagesRequest>(
    {
      displayContent: s.optional(s.lazy(() => endpointDisplayContentSchema)),
      restEndpointIdentifier: restEndpointIdentifierSchema,
      tryItState: s.optional(s.lazy(() => tryItStateV2PortalproductsProductrestendpointpagesRequestSchema)),
      _keysMap: {
        displayContent: "DisplayContent",
        restEndpointIdentifier: "RestEndpointIdentifier",
        tryItState: "TryItState",
      },
    },
    { additionalProperties: s.json() },
  );
