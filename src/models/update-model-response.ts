import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateModelResponse = {
  /** The content-type for the model, for example, "application/json". */
  contentType?: string;
  /** The description of the model. */
  description?: string;
  /** The model identifier. */
  modelId?: string;
  /** The name of the model. Must be alphanumeric. */
  name?: string;
  /**
   * The schema for the model. For application/json models, this should be JSON schema draft 4
   * model.
   */
  schema?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateModelResponseSchema: Schema<UpdateModelResponse> = s.object<UpdateModelResponse>(
  {
    contentType: s.optional(s.string()),
    description: s.optional(s.string()),
    modelId: s.optional(s.string()),
    name: s.optional(s.string()),
    schema: s.optional(s.string()),
    _keysMap: {
      contentType: "ContentType",
      description: "Description",
      modelId: "ModelId",
      name: "Name",
      schema: "Schema",
    },
  },
  { additionalProperties: s.json() },
);
