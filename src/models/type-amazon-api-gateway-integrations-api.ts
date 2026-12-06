import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies an API method integration type. The valid value is one of the following: For the HTTP
 * and HTTP proxy integrations, each integration can specify a protocol (http/https), port and path.
 * Standard 80 and 443 ports are supported as well as custom ports above 1024. An HTTP or HTTP proxy
 * integration with a connectionType of VPC_LINK is referred to as a private integration and uses a
 * VpcLink to connect API Gateway to a network load balancer of a VPC.
 */
export const TypeAmazonApiGatewayIntegrationsApi = {
  Http: "HTTP",
  Aws: "AWS",
  Mock: "MOCK",
  HttpProxy: "HTTP_PROXY",
  AwsProxy: "AWS_PROXY",
} as const;
export type TypeAmazonApiGatewayIntegrationsApi =
  | (typeof TypeAmazonApiGatewayIntegrationsApi)[keyof typeof TypeAmazonApiGatewayIntegrationsApi]
  | (string & {});

export const typeAmazonApiGatewayIntegrationsApiSchema: EnumSchema<TypeAmazonApiGatewayIntegrationsApi> =
  s.enumOf<TypeAmazonApiGatewayIntegrationsApi>(TypeAmazonApiGatewayIntegrationsApi);
