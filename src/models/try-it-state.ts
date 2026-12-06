import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The try it state. */
export const TryItState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type TryItState = (typeof TryItState)[keyof typeof TryItState] | (string & {});

export const tryItStateSchema: EnumSchema<TryItState> = s.enumOf<TryItState>(TryItState);
