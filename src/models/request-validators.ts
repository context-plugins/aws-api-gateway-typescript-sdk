import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestValidatorSchema, type RequestValidator } from "./request-validator.js";

export type RequestValidators = {
  /** The current page of elements from this collection. */
  items?: RequestValidator[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestValidatorsSchema: Schema<RequestValidators> = s.object<RequestValidators>(
  {
    items: s.optional(s.array(s.lazy(() => requestValidatorSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
