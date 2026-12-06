import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the pass-through behavior for incoming requests based on the Content-Type header in the
 * request, and the available mapping templates specified as the requestTemplates property on the
 * Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER.
 * Supported only for WebSocket APIs. WHEN_NO_MATCH passes the request body for unmapped content
 * types through to the integration backend without transformation. NEVER rejects unmapped content
 * types with an HTTP 415 Unsupported Media Type response. WHEN_NO_TEMPLATES allows pass-through
 * when the integration has n
 */
export const PassthroughBehavior = {
  WhenNoMatch: "WHEN_NO_MATCH",
  Never: "NEVER",
  WhenNoTemplates: "WHEN_NO_TEMPLATES",
} as const;
export type PassthroughBehavior =
  | (typeof PassthroughBehavior)[keyof typeof PassthroughBehavior]
  | (string & {});

export const passthroughBehaviorSchema: EnumSchema<PassthroughBehavior> =
  s.enumOf<PassthroughBehavior>(PassthroughBehavior);
