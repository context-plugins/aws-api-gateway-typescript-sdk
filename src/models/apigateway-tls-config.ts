import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApigatewayTlsConfig = {
  /**
   * If you specify a server name, API Gateway uses it to verify the hostname on the integration's
   * certificate. The server name is also included in the TLS handshake to support Server Name
   * Indication (SNI) or virtual hosting.
   */
  serverNameToVerify?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apigatewayTlsConfigSchema: Schema<ApigatewayTlsConfig> = s.object<ApigatewayTlsConfig>(
  {
    serverNameToVerify: s.optional(s.string()),
    _keysMap: {
      serverNameToVerify: "ServerNameToVerify",
    },
  },
  { additionalProperties: s.json() },
);
