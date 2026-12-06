import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAmazonApiGatewayDomainNamesApi = {
  Regional: "REGIONAL",
  Edge: "EDGE",
  Private: "PRIVATE",
} as const;
export type TypeAmazonApiGatewayDomainNamesApi =
  | (typeof TypeAmazonApiGatewayDomainNamesApi)[keyof typeof TypeAmazonApiGatewayDomainNamesApi]
  | (string & {});

export const typeAmazonApiGatewayDomainNamesApiSchema: EnumSchema<TypeAmazonApiGatewayDomainNamesApi> =
  s.enumOf<TypeAmazonApiGatewayDomainNamesApi>(TypeAmazonApiGatewayDomainNamesApi);
