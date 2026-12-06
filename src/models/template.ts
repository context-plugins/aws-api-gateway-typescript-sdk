import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Template = {
  /**
   * The Apache Velocity Template Language (VTL) template content used for the template resource.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateSchema: Schema<Template> = s.object<Template>(
  {
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
