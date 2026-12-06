import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The try it state of the product REST endpoint page. */
export const TryItStateV2PortalproductsProductrestendpointpagesRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type TryItStateV2PortalproductsProductrestendpointpagesRequest =
  | (typeof TryItStateV2PortalproductsProductrestendpointpagesRequest)[keyof typeof TryItStateV2PortalproductsProductrestendpointpagesRequest]
  | (string & {});

export const tryItStateV2PortalproductsProductrestendpointpagesRequestSchema: EnumSchema<TryItStateV2PortalproductsProductrestendpointpagesRequest> =
  s.enumOf<TryItStateV2PortalproductsProductrestendpointpagesRequest>(
    TryItStateV2PortalproductsProductrestendpointpagesRequest,
  );
