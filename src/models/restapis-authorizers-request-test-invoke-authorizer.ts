import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestapisAuthorizersRequestTestInvokeAuthorizer = {
  /**
   * A key-value map of headers to simulate an incoming invocation request. This is where the
   * incoming authorization token, or identity source, should be specified.
   */
  headers?: Record<string, string>;
  /**
   * The headers as a map from string to list of values to simulate an incoming invocation request.
   * This is where the incoming authorization token, or identity source, may be specified.
   */
  multiValueHeaders?: Record<string, unknown>;
  /**
   * The URI path, including query string, of the simulated invocation request. Use this to specify
   * path parameters and query string parameters.
   */
  pathWithQueryString?: string;
  /** The simulated request body of an incoming invocation request. */
  body?: string;
  /** A key-value map of stage variables to simulate an invocation on a deployed Stage. */
  stageVariables?: Record<string, string>;
  /** A key-value map of additional context variables. */
  additionalContext?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisAuthorizersRequestTestInvokeAuthorizerSchema: Schema<RestapisAuthorizersRequestTestInvokeAuthorizer> =
  s.object<RestapisAuthorizersRequestTestInvokeAuthorizer>(
    {
      headers: s.optional(s.record(s.string(), s.string())),
      multiValueHeaders: s.optional(s.record(s.string(), s.unknown())),
      pathWithQueryString: s.optional(s.string()),
      body: s.optional(s.string()),
      stageVariables: s.optional(s.record(s.string(), s.string())),
      additionalContext: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
