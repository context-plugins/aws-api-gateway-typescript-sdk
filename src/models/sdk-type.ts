import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sdkConfigurationPropertySchema,
  type SdkConfigurationProperty,
} from "./sdk-configuration-property.js";

export type SdkType = {
  /** The identifier of an SdkType instance. */
  id?: string;
  /** The user-friendly name of an SdkType instance. */
  friendlyName?: string;
  /** The description of an SdkType. */
  description?: string;
  /** A list of configuration properties of an SdkType. */
  configurationProperties?: SdkConfigurationProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sdkTypeSchema: Schema<SdkType> = s.object<SdkType>(
  {
    id: s.optional(s.string()),
    friendlyName: s.optional(s.string()),
    description: s.optional(s.string()),
    configurationProperties: s.optional(s.array(s.lazy(() => sdkConfigurationPropertySchema))),
  },
  { additionalProperties: s.json() },
);
