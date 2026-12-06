import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestapisResourcesMethodsHttpMethodRequestTestInvokeMethod = {
  /**
   * The URI path, including query string, of the simulated invocation request. Use this to specify
   * path parameters and query string parameters.
   */
  pathWithQueryString?: string;
  /** The simulated request body of an incoming invocation request. */
  body?: string;
  /** A key-value map of headers to simulate an incoming invocation request. */
  headers?: Record<string, string>;
  /**
   * The headers as a map from string to list of values to simulate an incoming invocation request.
   */
  multiValueHeaders?: Record<string, unknown>;
  /**
   * A ClientCertificate identifier to use in the test invocation. API Gateway will use the
   * certificate when making the HTTPS request to the defined back-end endpoint.
   */
  clientCertificateId?: string;
  /** A key-value map of stage variables to simulate an invocation on a deployed Stage. */
  stageVariables?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisResourcesMethodsHttpMethodRequestTestInvokeMethodSchema: Schema<RestapisResourcesMethodsHttpMethodRequestTestInvokeMethod> =
  s.object<RestapisResourcesMethodsHttpMethodRequestTestInvokeMethod>(
    {
      pathWithQueryString: s.optional(s.string()),
      body: s.optional(s.string()),
      headers: s.optional(s.record(s.string(), s.string())),
      multiValueHeaders: s.optional(s.record(s.string(), s.unknown())),
      clientCertificateId: s.optional(s.string()),
      stageVariables: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
