import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentStatusSchema, type DeploymentStatus } from "./deployment-status.js";

export type CreateDeploymentResponse = {
  /** Specifies whether a deployment was automatically released. */
  autoDeployed?: boolean;
  /** The date and time when the Deployment resource was created. */
  createdDate?: Date;
  /** The identifier for the deployment. */
  deploymentId?: string;
  /** The status of the deployment: PENDING, FAILED, or SUCCEEDED. */
  deploymentStatus?: DeploymentStatus;
  /** May contain additional feedback on the status of an API deployment. */
  deploymentStatusMessage?: string;
  /** The description for the deployment. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeploymentResponseSchema: Schema<CreateDeploymentResponse> =
  s.object<CreateDeploymentResponse>(
    {
      autoDeployed: s.optional(s.boolean()),
      createdDate: s.optional(s.dateTime()),
      deploymentId: s.optional(s.string()),
      deploymentStatus: s.optional(s.lazy(() => deploymentStatusSchema)),
      deploymentStatusMessage: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        autoDeployed: "AutoDeployed",
        createdDate: "CreatedDate",
        deploymentId: "DeploymentId",
        deploymentStatus: "DeploymentStatus",
        deploymentStatusMessage: "DeploymentStatusMessage",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
