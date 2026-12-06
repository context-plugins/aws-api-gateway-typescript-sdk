import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiKey = {
  /** The identifier of the API Key. */
  id?: string;
  /** The value of the API Key. */
  value?: string;
  /** The name of the API Key. */
  name?: string;
  /**
   * An Amazon Web Services Marketplace customer identifier, when integrating with the Amazon Web
   * Services SaaS Marketplace.
   */
  customerId?: string;
  /** The description of the API Key. */
  description?: string;
  /** Specifies whether the API Key can be used by callers. */
  enabled?: boolean;
  /** The timestamp when the API Key was created. */
  createdDate?: Date;
  /** The timestamp when the API Key was last updated. */
  lastUpdatedDate?: Date;
  /** A list of Stage resources that are associated with the ApiKey resource. */
  stageKeys?: string[];
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiKeySchema: Schema<ApiKey> = s.object<ApiKey>(
  {
    id: s.optional(s.string()),
    value: s.optional(s.string()),
    name: s.optional(s.string()),
    customerId: s.optional(s.string()),
    description: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    createdDate: s.optional(s.dateTime()),
    lastUpdatedDate: s.optional(s.dateTime()),
    stageKeys: s.optional(s.array(s.string())),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
