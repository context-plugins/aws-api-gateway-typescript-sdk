import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestInvokeMethodResponse = {
  /** The HTTP status code. */
  status?: number;
  /** The body of the HTTP response. */
  body?: string;
  /** The headers of the HTTP response. */
  headers?: Record<string, string>;
  /** The headers of the HTTP response as a map from string to list of values. */
  multiValueHeaders?: Record<string, unknown>;
  /** The API Gateway execution log for the test invoke request. */
  log?: string;
  /** The execution latency, in ms, of the test invoke request. */
  latency?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testInvokeMethodResponseSchema: Schema<TestInvokeMethodResponse> =
  s.object<TestInvokeMethodResponse>(
    {
      status: s.optional(s.int()),
      body: s.optional(s.string()),
      headers: s.optional(s.record(s.string(), s.string())),
      multiValueHeaders: s.optional(s.record(s.string(), s.unknown())),
      log: s.optional(s.string()),
      latency: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
