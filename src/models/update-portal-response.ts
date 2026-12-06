import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationSchema, type Authorization } from "./authorization.js";
import {
  endpointConfigurationResponseSchema,
  type EndpointConfigurationResponse,
} from "./endpoint-configuration-response.js";
import { portalContentSchema, type PortalContent } from "./portal-content.js";
import { previewSchema, type Preview } from "./preview.js";
import {
  publishStatusUpdatePortalResponseSchema,
  type PublishStatusUpdatePortalResponse,
} from "./publish-status-update-portal-response.js";
import { statusExceptionSchema, type StatusException } from "./status-exception.js";

export type UpdatePortalResponse = {
  authorization?: Authorization;
  endpointConfiguration?: EndpointConfigurationResponse;
  /** The ARNs of the portal products included in the portal. */
  includedPortalProductArns?: string[];
  /** The timestamp when the portal was last modified. */
  lastModified?: Date;
  /** The timestamp when the portal was last published. */
  lastPublished?: Date;
  /** The description associated with the last time the portal was published. */
  lastPublishedDescription?: string;
  /** The ARN of the portal. */
  portalArn?: string;
  portalContent?: PortalContent;
  /** The portal identifier. */
  portalId?: string;
  preview?: Preview;
  /** The publishStatus. */
  publishStatus?: PublishStatusUpdatePortalResponse;
  /** The CloudWatch RUM app monitor name. */
  rumAppMonitorName?: string;
  statusException?: StatusException;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePortalResponseSchema: Schema<UpdatePortalResponse> = s.object<UpdatePortalResponse>(
  {
    authorization: s.optional(s.lazy(() => authorizationSchema)),
    endpointConfiguration: s.optional(s.lazy(() => endpointConfigurationResponseSchema)),
    includedPortalProductArns: s.optional(s.array(s.string())),
    lastModified: s.optional(s.dateTime()),
    lastPublished: s.optional(s.dateTime()),
    lastPublishedDescription: s.optional(s.string()),
    portalArn: s.optional(s.string()),
    portalContent: s.optional(s.lazy(() => portalContentSchema)),
    portalId: s.optional(s.string()),
    preview: s.optional(s.lazy(() => previewSchema)),
    publishStatus: s.optional(s.lazy(() => publishStatusUpdatePortalResponseSchema)),
    rumAppMonitorName: s.optional(s.string()),
    statusException: s.optional(s.lazy(() => statusExceptionSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      authorization: "Authorization",
      endpointConfiguration: "EndpointConfiguration",
      includedPortalProductArns: "IncludedPortalProductArns",
      lastModified: "LastModified",
      lastPublished: "LastPublished",
      lastPublishedDescription: "LastPublishedDescription",
      portalArn: "PortalArn",
      portalContent: "PortalContent",
      portalId: "PortalId",
      preview: "Preview",
      publishStatus: "PublishStatus",
      rumAppMonitorName: "RumAppMonitorName",
      statusException: "StatusException",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
