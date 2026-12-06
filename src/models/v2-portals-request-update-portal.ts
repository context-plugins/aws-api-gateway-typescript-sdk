import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationSchema, type Authorization } from "./authorization.js";
import {
  endpointConfigurationRequestSchema,
  type EndpointConfigurationRequest,
} from "./endpoint-configuration-request.js";
import { portalContentSchema, type PortalContent } from "./portal-content.js";

export type V2PortalsRequestUpdatePortal = {
  authorization?: Authorization;
  endpointConfiguration?: EndpointConfigurationRequest;
  /** The ARNs of the portal products included in the portal. */
  includedPortalProductArns?: string[];
  /** The logo URI. */
  logoUri?: string;
  portalContent?: PortalContent;
  /** The CloudWatch RUM app monitor name. */
  rumAppMonitorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalsRequestUpdatePortalSchema: Schema<V2PortalsRequestUpdatePortal> =
  s.object<V2PortalsRequestUpdatePortal>(
    {
      authorization: s.optional(s.lazy(() => authorizationSchema)),
      endpointConfiguration: s.optional(s.lazy(() => endpointConfigurationRequestSchema)),
      includedPortalProductArns: s.optional(s.array(s.string())),
      logoUri: s.optional(s.string()),
      portalContent: s.optional(s.lazy(() => portalContentSchema)),
      rumAppMonitorName: s.optional(s.string()),
      _keysMap: {
        authorization: "Authorization",
        endpointConfiguration: "EndpointConfiguration",
        includedPortalProductArns: "IncludedPortalProductArns",
        logoUri: "LogoUri",
        portalContent: "PortalContent",
        rumAppMonitorName: "RumAppMonitorName",
      },
    },
    { additionalProperties: s.json() },
  );
