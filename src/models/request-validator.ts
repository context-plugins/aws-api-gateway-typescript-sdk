import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestValidator = {
  /** The identifier of this RequestValidator. */
  id?: string;
  /** The name of this RequestValidator */
  name?: string;
  /**
   * A Boolean flag to indicate whether to validate a request body according to the configured Model
   * schema.
   */
  validateRequestBody?: boolean;
  /** A Boolean flag to indicate whether to validate request parameters (true) or not (false). */
  validateRequestParameters?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestValidatorSchema: Schema<RequestValidator> = s.object<RequestValidator>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    validateRequestBody: s.optional(s.boolean()),
    validateRequestParameters: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
