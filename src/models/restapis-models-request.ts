import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestapisModelsRequest = {
  /** The name of the model. Must be alphanumeric. */
  name: string;
  /** The description of the model. */
  description?: string;
  /**
   * The schema for the model. For application/json models, this should be JSON schema draft 4
   * model. The maximum size of the model is 400 KB.
   */
  schema?: string;
  /** The content-type for the model. */
  contentType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisModelsRequestSchema: Schema<RestapisModelsRequest> = s.object<RestapisModelsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    schema: s.optional(s.string()),
    contentType: s.string(),
  },
  { additionalProperties: s.json() },
);
