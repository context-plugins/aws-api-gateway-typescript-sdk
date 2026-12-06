import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestapisRequestvalidatorsRequest = {
  /** The name of the to-be-created RequestValidator. */
  name?: string;
  /**
   * A Boolean flag to indicate whether to validate request body according to the configured model
   * schema for the method (true) or not (false).
   */
  validateRequestBody?: boolean;
  /** A Boolean flag to indicate whether to validate request parameters, true, or not false. */
  validateRequestParameters?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisRequestvalidatorsRequestSchema: Schema<RestapisRequestvalidatorsRequest> =
  s.object<RestapisRequestvalidatorsRequest>(
    {
      name: s.optional(s.string()),
      validateRequestBody: s.optional(s.boolean()),
      validateRequestParameters: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
