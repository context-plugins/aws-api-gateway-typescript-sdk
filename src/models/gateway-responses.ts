import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayResponseSchema, type GatewayResponse } from "./gateway-response.js";

export type GatewayResponses = {
  /** Returns the entire collection, because of no pagination support. */
  items?: GatewayResponse[];
  /**
   * The current pagination position in the paged result set. The GatewayResponse collection does
   * not support pagination and the position does not apply here.
   */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayResponsesSchema: Schema<GatewayResponses> = s.object<GatewayResponses>(
  {
    items: s.optional(s.array(s.lazy(() => gatewayResponseSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
