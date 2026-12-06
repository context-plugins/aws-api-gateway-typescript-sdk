import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientCertificate = {
  /** The identifier of the client certificate. */
  clientCertificateId?: string;
  /** The description of the client certificate. */
  description?: string;
  /**
   * The PEM-encoded public key of the client certificate, which can be used to configure
   * certificate authentication in the integration endpoint .
   */
  pemEncodedCertificate?: string;
  /** The timestamp when the client certificate was created. */
  createdDate?: Date;
  /** The timestamp when the client certificate will expire. */
  expirationDate?: Date;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientCertificateSchema: Schema<ClientCertificate> = s.object<ClientCertificate>(
  {
    clientCertificateId: s.optional(s.string()),
    description: s.optional(s.string()),
    pemEncodedCertificate: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    expirationDate: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
