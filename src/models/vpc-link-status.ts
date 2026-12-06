import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the VPC link. */
export const VpcLinkStatus = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Failed: "FAILED",
  Inactive: "INACTIVE",
} as const;
export type VpcLinkStatus = (typeof VpcLinkStatus)[keyof typeof VpcLinkStatus] | (string & {});

export const vpcLinkStatusSchema: EnumSchema<VpcLinkStatus> = s.enumOf<VpcLinkStatus>(VpcLinkStatus);
