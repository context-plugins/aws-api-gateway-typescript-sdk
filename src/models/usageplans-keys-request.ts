import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsageplansKeysRequest = {
  /** The identifier of a UsagePlanKey resource for a plan customer. */
  keyId: string;
  /** The type of a UsagePlanKey resource for a plan customer. */
  keyType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageplansKeysRequestSchema: Schema<UsageplansKeysRequest> = s.object<UsageplansKeysRequest>(
  {
    keyId: s.string(),
    keyType: s.string(),
  },
  { additionalProperties: s.json() },
);
