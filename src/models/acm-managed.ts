import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcmManaged = {
  /** The certificate ARN. */
  certificateArn: string;
  /** The domain name. */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acmManagedSchema: Schema<AcmManaged> = s.object<AcmManaged>(
  {
    certificateArn: s.string(),
    domainName: s.string(),
    _keysMap: {
      certificateArn: "CertificateArn",
      domainName: "DomainName",
    },
  },
  { additionalProperties: s.json() },
);
