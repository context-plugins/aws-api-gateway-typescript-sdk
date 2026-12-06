import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationSchema, type Authorization } from "./authorization.js";
import {
  endpointConfigurationResponseSchema,
  type EndpointConfigurationResponse,
} from "./endpoint-configuration-response.js";
import { portalContentSchema, type PortalContent } from "./portal-content.js";
import { publishStatusSchema, type PublishStatus } from "./publish-status.js";
import { statusExceptionSchema, type StatusException } from "./status-exception.js";

export type CreatePortalResponse = {
  authorization?: Authorization;
  endpointConfiguration?: EndpointConfigurationResponse;
  /** The ARNs of the portal products included in the portal. */
  includedPortalProductArns?: string[];
  /** The timestamp when the portal configuration was last modified. */
  lastModified?: Date;
  /** The timestamp when the portal was last published. */
  lastPublished?: Date;
  /** A user-written description of the changes made in the last published version of the portal. */
  lastPublishedDescription?: string;
  /** The ARN of the portal. */
  portalArn?: string;
  portalContent?: PortalContent;
  /** The portal identifier. */
  portalId?: string;
  /** The current publishing status of the portal. */
  publishStatus?: PublishStatus;
  /** The name of the Amazon CloudWatch RUM app monitor. */
  rumAppMonitorName?: string;
  statusException?: StatusException;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPortalResponseSchema: Schema<CreatePortalResponse> = s.object<CreatePortalResponse>(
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
    publishStatus: s.optional(s.lazy(() => publishStatusSchema)),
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
      publishStatus: "PublishStatus",
      rumAppMonitorName: "RumAppMonitorName",
      statusException: "StatusException",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
