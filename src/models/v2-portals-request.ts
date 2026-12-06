import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationSchema, type Authorization } from "./authorization.js";
import {
  endpointConfigurationRequestSchema,
  type EndpointConfigurationRequest,
} from "./endpoint-configuration-request.js";
import { portalContentSchema, type PortalContent } from "./portal-content.js";

export type V2PortalsRequest = {
  authorization: Authorization;
  endpointConfiguration: EndpointConfigurationRequest;
  /** The ARNs of the portal products included in the portal. */
  includedPortalProductArns?: string[];
  /** The URI for the portal logo image that is displayed in the portal header. */
  logoUri?: string;
  portalContent: PortalContent;
  /** The name of the Amazon CloudWatch RUM app monitor for the portal. */
  rumAppMonitorName?: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalsRequestSchema: Schema<V2PortalsRequest> = s.object<V2PortalsRequest>(
  {
    authorization: authorizationSchema,
    endpointConfiguration: endpointConfigurationRequestSchema,
    includedPortalProductArns: s.optional(s.array(s.string())),
    logoUri: s.optional(s.string()),
    portalContent: portalContentSchema,
    rumAppMonitorName: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      authorization: "Authorization",
      endpointConfiguration: "EndpointConfiguration",
      includedPortalProductArns: "IncludedPortalProductArns",
      logoUri: "LogoUri",
      portalContent: "PortalContent",
      rumAppMonitorName: "RumAppMonitorName",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
