import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { patchOperationSchema, type PatchOperation } from "./patch-operation.js";

export type RestapisResourcesRequestUpdateResource = {
  /** For more information about supported patch operations, see Patch Operations. */
  patchOperations?: PatchOperation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisResourcesRequestUpdateResourceSchema: Schema<RestapisResourcesRequestUpdateResource> =
  s.object<RestapisResourcesRequestUpdateResource>(
    {
      patchOperations: s.optional(s.array(s.lazy(() => patchOperationSchema))),
    },
    { additionalProperties: s.json() },
  );
