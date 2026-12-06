import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentSchema, type Deployment } from "./deployment.js";

export type Deployments = {
  /** The current page of elements from this collection. */
  items?: Deployment[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentsSchema: Schema<Deployments> = s.object<Deployments>(
  {
    items: s.optional(s.array(s.lazy(() => deploymentSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
