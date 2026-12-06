import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageKeySchema, type StageKey } from "./stage-key.js";

export type ApikeysRequest = {
  /** The name of the ApiKey. */
  name?: string;
  /** The description of the ApiKey. */
  description?: string;
  /** Specifies whether the ApiKey can be used by callers. */
  enabled?: boolean;
  /**
   * Specifies whether (true) or not (false) the key identifier is distinct from the created API key
   * value. This parameter is deprecated and should not be used.
   */
  generateDistinctId?: boolean;
  /** Specifies a value of the API key. */
  value?: string;
  /** DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key. */
  stageKeys?: StageKey[];
  /**
   * An Amazon Web Services Marketplace customer identifier, when integrating with the Amazon Web
   * Services SaaS Marketplace.
   */
  customerId?: string;
  /**
   * The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up
   * to 128 characters and must not start with aws:. The tag value can be up to 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apikeysRequestSchema: Schema<ApikeysRequest> = s.object<ApikeysRequest>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    generateDistinctId: s.optional(s.boolean()),
    value: s.optional(s.string()),
    stageKeys: s.optional(s.array(s.lazy(() => stageKeySchema))),
    customerId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
