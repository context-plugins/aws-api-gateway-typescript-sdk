import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BasePathMapping = {
  /**
   * The base path name that callers of the API must provide as part of the URL after the domain
   * name.
   */
  basePath?: string;
  /** The string identifier of the associated RestApi. */
  restApiId?: string;
  /** The name of the associated stage. */
  stage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const basePathMappingSchema: Schema<BasePathMapping> = s.object<BasePathMapping>(
  {
    basePath: s.optional(s.string()),
    restApiId: s.optional(s.string()),
    stage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
