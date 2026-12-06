import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApigatewayMutualTlsAuthenticationInput = {
  /**
   * An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example,
   * s3://bucket-name/key-name. The truststore can contain certificates from public or private
   * certificate authorities. To update the truststore, upload a new version to S3, and then update
   * your custom domain name to use the new version. To update the truststore, you must have
   * permissions to access the S3 object.
   */
  truststoreUri?: string;
  /**
   * The version of the S3 object that contains your truststore. To specify a version, you must have
   * versioning enabled for the S3 bucket.
   */
  truststoreVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apigatewayMutualTlsAuthenticationInputSchema: Schema<ApigatewayMutualTlsAuthenticationInput> =
  s.object<ApigatewayMutualTlsAuthenticationInput>(
    {
      truststoreUri: s.optional(s.string()),
      truststoreVersion: s.optional(s.string()),
      _keysMap: {
        truststoreUri: "TruststoreUri",
        truststoreVersion: "TruststoreVersion",
      },
    },
    { additionalProperties: s.json() },
  );
