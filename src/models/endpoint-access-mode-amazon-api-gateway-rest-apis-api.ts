import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The endpoint access mode of the RestApi. */
export const EndpointAccessModeAmazonApiGatewayRestApisApi = {
  Basic: "BASIC",
  Strict: "STRICT",
} as const;
export type EndpointAccessModeAmazonApiGatewayRestApisApi =
  | (typeof EndpointAccessModeAmazonApiGatewayRestApisApi)[keyof typeof EndpointAccessModeAmazonApiGatewayRestApisApi]
  | (string & {});

export const endpointAccessModeAmazonApiGatewayRestApisApiSchema: EnumSchema<EndpointAccessModeAmazonApiGatewayRestApisApi> =
  s.enumOf<EndpointAccessModeAmazonApiGatewayRestApisApi>(EndpointAccessModeAmazonApiGatewayRestApisApi);
