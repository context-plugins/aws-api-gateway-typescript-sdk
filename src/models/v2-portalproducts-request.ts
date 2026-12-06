import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2PortalproductsRequest = {
  /** A description of the portal product. */
  description?: string;
  /** The name of the portal product as it appears in a published portal. */
  displayName: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalproductsRequestSchema: Schema<V2PortalproductsRequest> =
  s.object<V2PortalproductsRequest>(
    {
      description: s.optional(s.string()),
      displayName: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        description: "Description",
        displayName: "DisplayName",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
