import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestapisResourcesRequest = {
  /** The last path segment for this resource. */
  pathPart: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisResourcesRequestSchema: Schema<RestapisResourcesRequest> =
  s.object<RestapisResourcesRequest>(
    {
      pathPart: s.string(),
    },
    { additionalProperties: s.json() },
  );
