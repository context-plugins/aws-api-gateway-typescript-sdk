import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcLinkSchema, type VpcLink } from "./vpc-link.js";

export type VpcLinks = {
  /** The current page of elements from this collection. */
  items?: VpcLink[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcLinksSchema: Schema<VpcLinks> = s.object<VpcLinks>(
  {
    items: s.optional(s.array(s.lazy(() => vpcLinkSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
