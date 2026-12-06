import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientCertificateSchema, type ClientCertificate } from "./client-certificate.js";

export type ClientCertificates = {
  /** The current page of elements from this collection. */
  items?: ClientCertificate[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientCertificatesSchema: Schema<ClientCertificates> = s.object<ClientCertificates>(
  {
    items: s.optional(s.array(s.lazy(() => clientCertificateSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
