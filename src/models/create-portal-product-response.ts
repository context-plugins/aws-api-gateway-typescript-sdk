import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayOrderSchema, type DisplayOrder } from "./display-order.js";

export type CreatePortalProductResponse = {
  /** A description of the portal product. */
  description?: string;
  /** The display name for the portal product. */
  displayName?: string;
  displayOrder?: DisplayOrder;
  /** The timestamp when the portal product was last modified. */
  lastModified?: Date;
  /** The ARN of the portal product. */
  portalProductArn?: string;
  /** The portal product identifier. */
  portalProductId?: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPortalProductResponseSchema: Schema<CreatePortalProductResponse> =
  s.object<CreatePortalProductResponse>(
    {
      description: s.optional(s.string()),
      displayName: s.optional(s.string()),
      displayOrder: s.optional(s.lazy(() => displayOrderSchema)),
      lastModified: s.optional(s.dateTime()),
      portalProductArn: s.optional(s.string()),
      portalProductId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        description: "Description",
        displayName: "DisplayName",
        displayOrder: "DisplayOrder",
        lastModified: "LastModified",
        portalProductArn: "PortalProductArn",
        portalProductId: "PortalProductId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
