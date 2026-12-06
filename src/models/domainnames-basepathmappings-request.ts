import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainnamesBasepathmappingsRequest = {
  /**
   * The base path name that callers of the API must provide as part of the URL after the domain
   * name. This value must be unique for all of the mappings across a single API. Specify '(none)'
   * if you do not want callers to specify a base path name after the domain name.
   */
  basePath?: string;
  /** The string identifier of the associated RestApi. */
  restApiId: string;
  /**
   * The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want
   * callers to explicitly specify the stage name after any base path name.
   */
  stage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainnamesBasepathmappingsRequestSchema: Schema<DomainnamesBasepathmappingsRequest> =
  s.object<DomainnamesBasepathmappingsRequest>(
    {
      basePath: s.optional(s.string()),
      restApiId: s.string(),
      stage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
