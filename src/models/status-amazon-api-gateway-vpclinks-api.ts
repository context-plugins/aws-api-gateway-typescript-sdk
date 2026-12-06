import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the VPC link. The valid values are AVAILABLE, PENDING, DELETING, or FAILED.
 * Deploying an API will wait if the status is PENDING and will fail if the status is DELETING.
 */
export const StatusAmazonApiGatewayVpclinksApi = {
  Available: "AVAILABLE",
  Pending: "PENDING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusAmazonApiGatewayVpclinksApi =
  | (typeof StatusAmazonApiGatewayVpclinksApi)[keyof typeof StatusAmazonApiGatewayVpclinksApi]
  | (string & {});

export const statusAmazonApiGatewayVpclinksApiSchema: EnumSchema<StatusAmazonApiGatewayVpclinksApi> =
  s.enumOf<StatusAmazonApiGatewayVpclinksApi>(StatusAmazonApiGatewayVpclinksApi);
