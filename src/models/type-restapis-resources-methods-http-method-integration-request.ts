import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies a put integration input's type. */
export const TypeRestapisResourcesMethodsHttpMethodIntegrationRequest = {
  Http: "HTTP",
  Aws: "AWS",
  Mock: "MOCK",
  HttpProxy: "HTTP_PROXY",
  AwsProxy: "AWS_PROXY",
} as const;
export type TypeRestapisResourcesMethodsHttpMethodIntegrationRequest =
  | (typeof TypeRestapisResourcesMethodsHttpMethodIntegrationRequest)[keyof typeof TypeRestapisResourcesMethodsHttpMethodIntegrationRequest]
  | (string & {});

export const typeRestapisResourcesMethodsHttpMethodIntegrationRequestSchema: EnumSchema<TypeRestapisResourcesMethodsHttpMethodIntegrationRequest> =
  s.enumOf<TypeRestapisResourcesMethodsHttpMethodIntegrationRequest>(
    TypeRestapisResourcesMethodsHttpMethodIntegrationRequest,
  );
