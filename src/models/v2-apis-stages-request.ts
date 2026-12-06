import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apigatewayAccessLogSettingsSchema,
  type ApigatewayAccessLogSettings,
} from "./apigateway-access-log-settings.js";
import { routeSettingsSchema, type RouteSettings } from "./route-settings.js";

export type V2ApisStagesRequest = {
  accessLogSettings?: ApigatewayAccessLogSettings;
  /**
   * Specifies whether updates to an API automatically trigger a new deployment. The default value
   * is false.
   */
  autoDeploy?: boolean;
  /** The identifier of a client certificate for a Stage. Supported only for WebSocket APIs. */
  clientCertificateId?: string;
  defaultRouteSettings?: RouteSettings;
  /** The deployment identifier of the API stage. */
  deploymentId?: string;
  /** The description for the API stage. */
  description?: string;
  /** Route settings for the stage, by routeKey. */
  routeSettings?: Record<string, RouteSettings>;
  /** The name of the stage. */
  stageName: string;
  /**
   * A map that defines the stage variables for a Stage. Variable names can have alphanumeric and
   * underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.
   */
  stageVariables?: Record<string, string>;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisStagesRequestSchema: Schema<V2ApisStagesRequest> = s.object<V2ApisStagesRequest>(
  {
    accessLogSettings: s.optional(s.lazy(() => apigatewayAccessLogSettingsSchema)),
    autoDeploy: s.optional(s.boolean()),
    clientCertificateId: s.optional(s.string()),
    defaultRouteSettings: s.optional(s.lazy(() => routeSettingsSchema)),
    deploymentId: s.optional(s.string()),
    description: s.optional(s.string()),
    routeSettings: s.optional(
      s.record(
        s.string(),
        s.lazy(() => routeSettingsSchema),
      ),
    ),
    stageName: s.string(),
    stageVariables: s.optional(s.record(s.string(), s.string())),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      accessLogSettings: "AccessLogSettings",
      autoDeploy: "AutoDeploy",
      clientCertificateId: "ClientCertificateId",
      defaultRouteSettings: "DefaultRouteSettings",
      deploymentId: "DeploymentId",
      description: "Description",
      routeSettings: "RouteSettings",
      stageName: "StageName",
      stageVariables: "StageVariables",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
