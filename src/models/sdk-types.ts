import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sdkTypeSchema, type SdkType } from "./sdk-type.js";

export type SdkTypes = {
  /** The current page of elements from this collection. */
  items?: SdkType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sdkTypesSchema: Schema<SdkTypes> = s.object<SdkTypes>(
  {
    items: s.optional(s.array(s.lazy(() => sdkTypeSchema))),
  },
  { additionalProperties: s.json() },
);
