import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApigatewayMutualTlsAuthentication = {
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
  /**
   * A list of warnings that API Gateway returns while processing your truststore. Invalid
   * certificates produce warnings. Mutual TLS is still enabled, but some clients might not be able
   * to access your API. To resolve warnings, upload a new truststore to S3, and then update you
   * domain name to use the new version.
   */
  truststoreWarnings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apigatewayMutualTlsAuthenticationSchema: Schema<ApigatewayMutualTlsAuthentication> =
  s.object<ApigatewayMutualTlsAuthentication>(
    {
      truststoreUri: s.optional(s.string()),
      truststoreVersion: s.optional(s.string()),
      truststoreWarnings: s.optional(s.array(s.string())),
      _keysMap: {
        truststoreUri: "TruststoreUri",
        truststoreVersion: "TruststoreVersion",
        truststoreWarnings: "TruststoreWarnings",
      },
    },
    { additionalProperties: s.json() },
  );
