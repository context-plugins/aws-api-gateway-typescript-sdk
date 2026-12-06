import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSchema, type Stage } from "./stage.js";

export type Stages = {
  /** The current page of elements from this collection. */
  item?: Stage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stagesSchema: Schema<Stages> = s.object<Stages>(
  {
    item: s.optional(s.array(s.lazy(() => stageSchema))),
  },
  { additionalProperties: s.json() },
);
