import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apigatewayAccessLogSettingsSchema,
  type ApigatewayAccessLogSettings,
} from "./apigateway-access-log-settings.js";
import { routeSettingsSchema, type RouteSettings } from "./route-settings.js";

export type CreateStageResponse = {
  accessLogSettings?: ApigatewayAccessLogSettings;
  /**
   * Specifies whether a stage is managed by API Gateway. If you created an API using quick create,
   * the $default stage is managed by API Gateway. You can't modify the $default stage.
   */
  apiGatewayManaged?: boolean;
  /**
   * Specifies whether updates to an API automatically trigger a new deployment. The default value
   * is false.
   */
  autoDeploy?: boolean;
  /** The identifier of a client certificate for a Stage. Supported only for WebSocket APIs. */
  clientCertificateId?: string;
  /** The timestamp when the stage was created. */
  createdDate?: Date;
  defaultRouteSettings?: RouteSettings;
  /**
   * The identifier of the Deployment that the Stage is associated with. Can't be updated if
   * autoDeploy is enabled.
   */
  deploymentId?: string;
  /** The description of the stage. */
  description?: string;
  /**
   * Describes the status of the last deployment of a stage. Supported only for stages with
   * autoDeploy enabled.
   */
  lastDeploymentStatusMessage?: string;
  /** The timestamp when the stage was last updated. */
  lastUpdatedDate?: Date;
  /** Route settings for the stage, by routeKey. */
  routeSettings?: Record<string, RouteSettings>;
  /** The name of the stage. */
  stageName?: string;
  /**
   * A map that defines the stage variables for a stage resource. Variable names can have
   * alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.
   */
  stageVariables?: Record<string, string>;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStageResponseSchema: Schema<CreateStageResponse> = s.object<CreateStageResponse>(
  {
    accessLogSettings: s.optional(s.lazy(() => apigatewayAccessLogSettingsSchema)),
    apiGatewayManaged: s.optional(s.boolean()),
    autoDeploy: s.optional(s.boolean()),
    clientCertificateId: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    defaultRouteSettings: s.optional(s.lazy(() => routeSettingsSchema)),
    deploymentId: s.optional(s.string()),
    description: s.optional(s.string()),
    lastDeploymentStatusMessage: s.optional(s.string()),
    lastUpdatedDate: s.optional(s.dateTime()),
    routeSettings: s.optional(
      s.record(
        s.string(),
        s.lazy(() => routeSettingsSchema),
      ),
    ),
    stageName: s.optional(s.string()),
    stageVariables: s.optional(s.record(s.string(), s.string())),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      accessLogSettings: "AccessLogSettings",
      apiGatewayManaged: "ApiGatewayManaged",
      autoDeploy: "AutoDeploy",
      clientCertificateId: "ClientCertificateId",
      createdDate: "CreatedDate",
      defaultRouteSettings: "DefaultRouteSettings",
      deploymentId: "DeploymentId",
      description: "Description",
      lastDeploymentStatusMessage: "LastDeploymentStatusMessage",
      lastUpdatedDate: "LastUpdatedDate",
      routeSettings: "RouteSettings",
      stageName: "StageName",
      stageVariables: "StageVariables",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
