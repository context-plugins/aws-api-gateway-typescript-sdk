import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcLinkStatusSchema, type VpcLinkStatus } from "./vpc-link-status.js";
import { vpcLinkVersionSchema, type VpcLinkVersion } from "./vpc-link-version.js";

export type CreateVpcLinkResponse = {
  /** The timestamp when the VPC link was created. */
  createdDate?: Date;
  /** The name of the VPC link. */
  name?: string;
  /** A list of security group IDs for the VPC link. */
  securityGroupIds?: string[];
  /** A list of subnet IDs to include in the VPC link. */
  subnetIds?: string[];
  /** Tags for the VPC link. */
  tags?: Record<string, string>;
  /** The ID of the VPC link. */
  vpcLinkId?: string;
  /** The status of the VPC link. */
  vpcLinkStatus?: VpcLinkStatus;
  /** A message summarizing the cause of the status of the VPC link. */
  vpcLinkStatusMessage?: string;
  /** The version of the VPC link. */
  vpcLinkVersion?: VpcLinkVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcLinkResponseSchema: Schema<CreateVpcLinkResponse> = s.object<CreateVpcLinkResponse>(
  {
    createdDate: s.optional(s.dateTime()),
    name: s.optional(s.string()),
    securityGroupIds: s.optional(s.array(s.string())),
    subnetIds: s.optional(s.array(s.string())),
    tags: s.optional(s.record(s.string(), s.string())),
    vpcLinkId: s.optional(s.string()),
    vpcLinkStatus: s.optional(s.lazy(() => vpcLinkStatusSchema)),
    vpcLinkStatusMessage: s.optional(s.string()),
    vpcLinkVersion: s.optional(s.lazy(() => vpcLinkVersionSchema)),
    _keysMap: {
      createdDate: "CreatedDate",
      name: "Name",
      securityGroupIds: "SecurityGroupIds",
      subnetIds: "SubnetIds",
      tags: "Tags",
      vpcLinkId: "VpcLinkId",
      vpcLinkStatus: "VpcLinkStatus",
      vpcLinkStatusMessage: "VpcLinkStatusMessage",
      vpcLinkVersion: "VpcLinkVersion",
    },
  },
  { additionalProperties: s.json() },
);
