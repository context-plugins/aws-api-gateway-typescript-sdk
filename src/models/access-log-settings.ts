import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessLogSettings = {
  /**
   * A single line format of the access logs of data, as specified by selected $context variables.
   * The format must include at least $context.requestId.
   */
  format?: string;
  /**
   * The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose
   * delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream,
   * the stream name must begin with amazon-apigateway-.
   */
  destinationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessLogSettingsSchema: Schema<AccessLogSettings> = s.object<AccessLogSettings>(
  {
    format: s.optional(s.string()),
    destinationArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
