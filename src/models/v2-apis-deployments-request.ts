import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2ApisDeploymentsRequest = {
  /** The description for the deployment resource. */
  description?: string;
  /** The name of the Stage resource for the Deployment resource to create. */
  stageName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisDeploymentsRequestSchema: Schema<V2ApisDeploymentsRequest> =
  s.object<V2ApisDeploymentsRequest>(
    {
      description: s.optional(s.string()),
      stageName: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        stageName: "StageName",
      },
    },
    { additionalProperties: s.json() },
  );
