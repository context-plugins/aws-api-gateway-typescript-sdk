import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApigatewayTooManyRequestsException = {
  /** The limit type. */
  limitType?: string;
  /** Describes the error encountered. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apigatewayTooManyRequestsExceptionSchema: Schema<ApigatewayTooManyRequestsException> =
  s.object<ApigatewayTooManyRequestsException>(
    {
      limitType: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        limitType: "LimitType",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
