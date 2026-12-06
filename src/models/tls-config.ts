import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TlsConfig = {
  /**
   * Specifies whether or not API Gateway skips verification that the certificate for an integration
   * endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables
   * you to use certificates that are signed by private certificate authorities, or certificates
   * that are self-signed. If enabled, API Gateway still performs basic certificate validation,
   * which includes checking the certificate's expiration date, hostname, and presence of a root
   * certificate authority. Supported only for HTTP and HTTP_PROXY integrations. Enabling
   * insecureSkipVerification isn't recommended, espe
   */
  insecureSkipVerification?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsConfigSchema: Schema<TlsConfig> = s.object<TlsConfig>(
  {
    insecureSkipVerification: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
