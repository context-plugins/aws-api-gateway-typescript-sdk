import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2PortalsPublishRequest = {
  /**
   * The description of the portal. When the portal is published, this description becomes the last
   * published description.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalsPublishRequestSchema: Schema<V2PortalsPublishRequest> =
  s.object<V2PortalsPublishRequest>(
    {
      description: s.optional(s.string()),
      _keysMap: {
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
