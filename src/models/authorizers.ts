import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerSchema, type Authorizer } from "./authorizer.js";

export type Authorizers = {
  /** The current page of elements from this collection. */
  items?: Authorizer[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizersSchema: Schema<Authorizers> = s.object<Authorizers>(
  {
    items: s.optional(s.array(s.lazy(() => authorizerSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
