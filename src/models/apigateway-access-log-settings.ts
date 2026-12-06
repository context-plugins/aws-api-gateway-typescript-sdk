import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApigatewayAccessLogSettings = {
  /** The ARN of the CloudWatch Logs log group to receive access logs. */
  destinationArn?: string;
  /**
   * A single line format of the access logs of data, as specified by selected $context variables.
   * The format must include at least $context.requestId.
   */
  format?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apigatewayAccessLogSettingsSchema: Schema<ApigatewayAccessLogSettings> =
  s.object<ApigatewayAccessLogSettings>(
    {
      destinationArn: s.optional(s.string()),
      format: s.optional(s.string()),
      _keysMap: {
        destinationArn: "DestinationArn",
        format: "Format",
      },
    },
    { additionalProperties: s.json() },
  );
