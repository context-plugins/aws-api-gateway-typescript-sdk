import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EndpointDisplayContentResponse = {
  /** The API documentation. */
  body?: string;
  /** The URL to invoke your REST API. */
  endpoint: string;
  /** The operation name. */
  operationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointDisplayContentResponseSchema: Schema<EndpointDisplayContentResponse> =
  s.object<EndpointDisplayContentResponse>(
    {
      body: s.optional(s.string()),
      endpoint: s.string(),
      operationName: s.optional(s.string()),
      _keysMap: {
        body: "Body",
        endpoint: "Endpoint",
        operationName: "OperationName",
      },
    },
    { additionalProperties: s.json() },
  );
