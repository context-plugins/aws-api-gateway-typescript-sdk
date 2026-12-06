import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the domain name access association source. */
export const AccessAssociationSourceType = {
  Vpce: "VPCE",
} as const;
export type AccessAssociationSourceType =
  | (typeof AccessAssociationSourceType)[keyof typeof AccessAssociationSourceType]
  | (string & {});

export const accessAssociationSourceTypeSchema: EnumSchema<AccessAssociationSourceType> =
  s.enumOf<AccessAssociationSourceType>(AccessAssociationSourceType);
