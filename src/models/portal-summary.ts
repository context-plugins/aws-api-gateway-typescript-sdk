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
  publishStatusPortalSummarySchema,
  type PublishStatusPortalSummary,
} from "./publish-status-portal-summary.js";
import { statusExceptionSchema, type StatusException } from "./status-exception.js";

export type PortalSummary = {
  authorization: Authorization;
  endpointConfiguration: EndpointConfigurationResponse;
  /** The ARNs of the portal products included in the portal. */
  includedPortalProductArns: string[];
  /** The timestamp when the portal was last modified. */
  lastModified: Date;
  /** The timestamp when the portal was last published. */
  lastPublished?: Date;
  /** The description of the portal the last time it was published. */
  lastPublishedDescription?: string;
  /** The ARN of the portal. */
  portalArn: string;
  portalContent: PortalContent;
  /** The portal identifier. */
  portalId: string;
  preview?: Preview;
  /** The publish status. */
  publishStatus?: PublishStatusPortalSummary;
  /** The CloudWatch RUM app monitor name. */
  rumAppMonitorName?: string;
  statusException?: StatusException;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalSummarySchema: Schema<PortalSummary> = s.object<PortalSummary>(
  {
    authorization: authorizationSchema,
    endpointConfiguration: endpointConfigurationResponseSchema,
    includedPortalProductArns: s.array(s.string()),
    lastModified: s.dateTime(),
    lastPublished: s.optional(s.dateTime()),
    lastPublishedDescription: s.optional(s.string()),
    portalArn: s.string(),
    portalContent: portalContentSchema,
    portalId: s.string(),
    preview: s.optional(s.lazy(() => previewSchema)),
    publishStatus: s.optional(s.lazy(() => publishStatusPortalSummarySchema)),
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
