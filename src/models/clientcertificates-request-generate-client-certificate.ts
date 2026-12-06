import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientcertificatesRequestGenerateClientCertificate = {
  /** The description of the ClientCertificate. */
  description?: string;
  /**
   * The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up
   * to 128 characters and must not start with aws:. The tag value can be up to 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientcertificatesRequestGenerateClientCertificateSchema: Schema<ClientcertificatesRequestGenerateClientCertificate> =
  s.object<ClientcertificatesRequestGenerateClientCertificate>(
    {
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
