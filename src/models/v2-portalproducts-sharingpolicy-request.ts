import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2PortalproductsSharingpolicyRequest = {
  /** The product sharing policy. */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalproductsSharingpolicyRequestSchema: Schema<V2PortalproductsSharingpolicyRequest> =
  s.object<V2PortalproductsSharingpolicyRequest>(
    {
      policyDocument: s.string(),
      _keysMap: {
        policyDocument: "PolicyDocument",
      },
    },
    { additionalProperties: s.json() },
  );
