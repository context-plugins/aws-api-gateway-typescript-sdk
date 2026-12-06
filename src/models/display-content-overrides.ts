import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisplayContentOverrides = {
  /**
   * By default, this is the documentation of your REST API from API Gateway. You can provide custom
   * documentation to override this value.
   */
  body?: string;
  /**
   * The URL for your REST API. By default, API Gateway uses the default execute API endpoint. You
   * can provide a custom domain to override this value.
   */
  endpoint?: string;
  /** The operation name of the product REST endpoint. */
  operationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const displayContentOverridesSchema: Schema<DisplayContentOverrides> =
  s.object<DisplayContentOverrides>(
    {
      body: s.optional(s.string()),
      endpoint: s.optional(s.string()),
      operationName: s.optional(s.string()),
      _keysMap: {
        body: "Body",
        endpoint: "Endpoint",
        operationName: "OperationName",
      },
    },
    { additionalProperties: s.json() },
  );
