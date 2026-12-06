import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The integration type of an integration. One of the following: AWS: for integrating the route or
 * method request with an AWS service action, including the Lambda function-invoking action. With
 * the Lambda function-invoking action, this is referred to as the Lambda custom integration. With
 * any other AWS service action, this is known as AWS integration. Supported only for WebSocket
 * APIs. AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS
 * service action. This integration is also referred to as a Lambda proxy integration. HTTP: for
 * integrating the route or meth
 */
export const IntegrationType = {
  Aws: "AWS",
  Http: "HTTP",
  Mock: "MOCK",
  HttpProxy: "HTTP_PROXY",
  AwsProxy: "AWS_PROXY",
} as const;
export type IntegrationType = (typeof IntegrationType)[keyof typeof IntegrationType] | (string & {});

export const integrationTypeSchema: EnumSchema<IntegrationType> = s.enumOf<IntegrationType>(IntegrationType);
