import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestInvokeAuthorizerResponse = {
  /**
   * The HTTP status code that the client would have received. Value is 0 if the authorizer
   * succeeded.
   */
  clientStatus?: number;
  /** The API Gateway execution log for the test authorizer request. */
  log?: string;
  /** The execution latency, in ms, of the test authorizer request. */
  latency?: number;
  /** The principal identity returned by the Authorizer */
  principalId?: string;
  /** The JSON policy document returned by the Authorizer */
  policy?: string;
  /** The authorization response. */
  authorization?: Record<string, unknown>;
  /**
   * The open identity claims, with any supported custom attributes, returned from the Cognito Your
   * User Pool configured for the API.
   */
  claims?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testInvokeAuthorizerResponseSchema: Schema<TestInvokeAuthorizerResponse> =
  s.object<TestInvokeAuthorizerResponse>(
    {
      clientStatus: s.optional(s.int()),
      log: s.optional(s.string()),
      latency: s.optional(s.int()),
      principalId: s.optional(s.string()),
      policy: s.optional(s.string()),
      authorization: s.optional(s.record(s.string(), s.unknown())),
      claims: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
