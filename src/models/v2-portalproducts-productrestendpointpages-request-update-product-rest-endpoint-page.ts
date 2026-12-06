import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointDisplayContentSchema, type EndpointDisplayContent } from "./endpoint-display-content.js";
import {
  tryItStateVariantZjnfjdSchema,
  type TryItStateVariantZjnfjd,
} from "./try-it-state-variant-zjnfjd.js";

export type V2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPage = {
  displayContent?: EndpointDisplayContent;
  /** The try it state of a product REST endpoint page. */
  tryItState?: TryItStateVariantZjnfjd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPageSchema: Schema<V2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPage> =
  s.object<V2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPage>(
    {
      displayContent: s.optional(s.lazy(() => endpointDisplayContentSchema)),
      tryItState: s.optional(s.lazy(() => tryItStateVariantZjnfjdSchema)),
      _keysMap: {
        displayContent: "DisplayContent",
        tryItState: "TryItState",
      },
    },
    { additionalProperties: s.json() },
  );
