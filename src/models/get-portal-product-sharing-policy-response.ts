import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPortalProductSharingPolicyResponse = {
  /** The product sharing policy. */
  policyDocument?: string;
  /** The portal product identifier. */
  portalProductId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPortalProductSharingPolicyResponseSchema: Schema<GetPortalProductSharingPolicyResponse> =
  s.object<GetPortalProductSharingPolicyResponse>(
    {
      policyDocument: s.optional(s.string()),
      portalProductId: s.optional(s.string()),
      _keysMap: {
        policyDocument: "PolicyDocument",
        portalProductId: "PortalProductId",
      },
    },
    { additionalProperties: s.json() },
  );
