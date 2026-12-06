import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonApiGatewayVpclinksApiSchema,
  type StatusAmazonApiGatewayVpclinksApi,
} from "./status-amazon-api-gateway-vpclinks-api.js";

export type VpcLink = {
  /** The identifier of the VpcLink. It is used in an Integration to reference this VpcLink. */
  id?: string;
  /** The name used to label and identify the VPC link. */
  name?: string;
  /** The description of the VPC link. */
  description?: string;
  /**
   * The ARN of the network load balancer of the VPC targeted by the VPC link. The network load
   * balancer must be owned by the same Amazon Web Services account of the API owner.
   */
  targetArns?: string[];
  /**
   * The status of the VPC link. The valid values are AVAILABLE, PENDING, DELETING, or FAILED.
   * Deploying an API will wait if the status is PENDING and will fail if the status is DELETING.
   */
  status?: StatusAmazonApiGatewayVpclinksApi;
  /** A description about the VPC link status. */
  statusMessage?: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcLinkSchema: Schema<VpcLink> = s.object<VpcLink>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    targetArns: s.optional(s.array(s.string())),
    status: s.optional(s.lazy(() => statusAmazonApiGatewayVpclinksApiSchema)),
    statusMessage: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
