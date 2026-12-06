import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayOrderSchema, type DisplayOrder } from "./display-order.js";

export type V2PortalproductsRequestUpdatePortalProduct = {
  /** The description. */
  description?: string;
  /** The displayName. */
  displayName?: string;
  displayOrder?: DisplayOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalproductsRequestUpdatePortalProductSchema: Schema<V2PortalproductsRequestUpdatePortalProduct> =
  s.object<V2PortalproductsRequestUpdatePortalProduct>(
    {
      description: s.optional(s.string()),
      displayName: s.optional(s.string()),
      displayOrder: s.optional(s.lazy(() => displayOrderSchema)),
      _keysMap: {
        description: "Description",
        displayName: "DisplayName",
        displayOrder: "DisplayOrder",
      },
    },
    { additionalProperties: s.json() },
  );
