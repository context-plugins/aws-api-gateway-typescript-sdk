import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsagePlanKey = {
  /** The Id of a usage plan key. */
  id?: string;
  /** The type of a usage plan key. Currently, the valid key type is API_KEY. */
  type?: string;
  /** The value of a usage plan key. */
  value?: string;
  /** The name of a usage plan key. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usagePlanKeySchema: Schema<UsagePlanKey> = s.object<UsagePlanKey>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    value: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
