import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the deployment: PENDING, FAILED, or SUCCEEDED. */
export const DeploymentStatus = {
  Pending: "PENDING",
  Failed: "FAILED",
  Deployed: "DEPLOYED",
} as const;
export type DeploymentStatus = (typeof DeploymentStatus)[keyof typeof DeploymentStatus] | (string & {});

export const deploymentStatusSchema: EnumSchema<DeploymentStatus> =
  s.enumOf<DeploymentStatus>(DeploymentStatus);
