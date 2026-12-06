import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainNameSchema, type DomainName } from "./domain-name.js";

export type DomainNames = {
  /** The current page of elements from this collection. */
  items?: DomainName[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainNamesSchema: Schema<DomainNames> = s.object<DomainNames>(
  {
    items: s.optional(s.array(s.lazy(() => domainNameSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
