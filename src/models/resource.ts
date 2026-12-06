import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSchema, type Method } from "./method.js";

export type Resource = {
  /** The resource's identifier. */
  id?: string;
  /** The parent resource's identifier. */
  parentId?: string;
  /** The last path segment for this resource. */
  pathPart?: string;
  /** The full path for this resource. */
  path?: string;
  /** Gets an API resource's method of a given HTTP verb. */
  resourceMethods?: Record<string, Method>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    id: s.optional(s.string()),
    parentId: s.optional(s.string()),
    pathPart: s.optional(s.string()),
    path: s.optional(s.string()),
    resourceMethods: s.optional(
      s.record(
        s.string(),
        s.lazy(() => methodSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
