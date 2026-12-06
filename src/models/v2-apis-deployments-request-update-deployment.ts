import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2ApisDeploymentsRequestUpdateDeployment = {
  /** The description for the deployment resource. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisDeploymentsRequestUpdateDeploymentSchema: Schema<V2ApisDeploymentsRequestUpdateDeployment> =
  s.object<V2ApisDeploymentsRequestUpdateDeployment>(
    {
      description: s.optional(s.string()),
      _keysMap: {
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
