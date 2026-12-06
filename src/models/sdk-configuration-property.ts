import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SdkConfigurationProperty = {
  /** The name of a an SdkType configuration property. */
  name?: string;
  /** The user-friendly name of an SdkType configuration property. */
  friendlyName?: string;
  /** The description of an SdkType configuration property. */
  description?: string;
  /**
   * A boolean flag of an SdkType configuration property to indicate if the associated SDK
   * configuration property is required (true) or not (false).
   */
  required?: boolean;
  /** The default value of an SdkType configuration property. */
  defaultValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sdkConfigurationPropertySchema: Schema<SdkConfigurationProperty> =
  s.object<SdkConfigurationProperty>(
    {
      name: s.optional(s.string()),
      friendlyName: s.optional(s.string()),
      description: s.optional(s.string()),
      required: s.optional(s.boolean()),
      defaultValue: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
