import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StageKey = {
  /** The string identifier of the associated RestApi. */
  restApiId?: string;
  /** The stage name associated with the stage key. */
  stageName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageKeySchema: Schema<StageKey> = s.object<StageKey>(
  {
    restApiId: s.optional(s.string()),
    stageName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
