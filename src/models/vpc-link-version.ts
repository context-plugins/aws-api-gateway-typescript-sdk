import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The version of the VPC link. */
export const VpcLinkVersion = {
  V2: "V2",
} as const;
export type VpcLinkVersion = (typeof VpcLinkVersion)[keyof typeof VpcLinkVersion] | (string & {});

export const vpcLinkVersionSchema: EnumSchema<VpcLinkVersion> = s.enumOf<VpcLinkVersion>(VpcLinkVersion);
