import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2ApisModelsRequest = {
  /** The content-type for the model, for example, "application/json". */
  contentType?: string;
  /** The description of the model. */
  description?: string;
  /** The name of the model. Must be alphanumeric. */
  name: string;
  /**
   * The schema for the model. For application/json models, this should be JSON schema draft 4
   * model.
   */
  schema: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisModelsRequestSchema: Schema<V2ApisModelsRequest> = s.object<V2ApisModelsRequest>(
  {
    contentType: s.optional(s.string()),
    description: s.optional(s.string()),
    name: s.string(),
    schema: s.string(),
    _keysMap: {
      contentType: "ContentType",
      description: "Description",
      name: "Name",
      schema: "Schema",
    },
  },
  { additionalProperties: s.json() },
);
