import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The try it state of a product REST endpoint page. */
export const TryItStateVariantZjnfjd = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type TryItStateVariantZjnfjd =
  | (typeof TryItStateVariantZjnfjd)[keyof typeof TryItStateVariantZjnfjd]
  | (string & {});

export const tryItStateVariantZjnfjdSchema: EnumSchema<TryItStateVariantZjnfjd> =
  s.enumOf<TryItStateVariantZjnfjd>(TryItStateVariantZjnfjd);
