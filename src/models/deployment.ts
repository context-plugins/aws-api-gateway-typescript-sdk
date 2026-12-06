import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSnapshotSchema, type MethodSnapshot } from "./method-snapshot.js";

export type Deployment = {
  /** The identifier for the deployment resource. */
  id?: string;
  /** The description for the deployment resource. */
  description?: string;
  /** The date and time that the deployment resource was created. */
  createdDate?: Date;
  /** A summary of the RestApi at the date and time that the deployment resource was created. */
  apiSummary?: Record<string, MethodSnapshot>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentSchema: Schema<Deployment> = s.object<Deployment>(
  {
    id: s.optional(s.string()),
    description: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    apiSummary: s.optional(
      s.record(
        s.string(),
        s.lazy(() => methodSnapshotSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
