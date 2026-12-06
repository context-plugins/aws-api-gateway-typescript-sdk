import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortalProductSummary = {
  /** The description. */
  description: string;
  /** The display name of a portal product. */
  displayName: string;
  /** The timestamp when the portal product was last modified. */
  lastModified: Date;
  /** The ARN of a portal product. */
  portalProductArn: string;
  /** The portal product identifier. */
  portalProductId: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalProductSummarySchema: Schema<PortalProductSummary> = s.object<PortalProductSummary>(
  {
    description: s.string(),
    displayName: s.string(),
    lastModified: s.dateTime(),
    portalProductArn: s.string(),
    portalProductId: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      description: "Description",
      displayName: "DisplayName",
      lastModified: "LastModified",
      portalProductArn: "PortalProductArn",
      portalProductId: "PortalProductId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
