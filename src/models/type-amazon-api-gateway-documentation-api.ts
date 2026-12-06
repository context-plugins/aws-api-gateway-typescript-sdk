import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of API entity to which the documentation content applies. Valid values are API,
 * AUTHORIZER, MODEL, RESOURCE, METHOD, PATH_PARAMETER, QUERY_PARAMETER, REQUEST_HEADER,
 * REQUEST_BODY, RESPONSE, RESPONSE_HEADER, and RESPONSE_BODY. Content inheritance does not apply to
 * any entity of the API, AUTHORIZER, METHOD, MODEL, REQUEST_BODY, or RESOURCE type.
 */
export const TypeAmazonApiGatewayDocumentationApi = {
  Api: "API",
  Authorizer: "AUTHORIZER",
  Model: "MODEL",
  Resource: "RESOURCE",
  Method: "METHOD",
  PathParameter: "PATH_PARAMETER",
  QueryParameter: "QUERY_PARAMETER",
  RequestHeader: "REQUEST_HEADER",
  RequestBody: "REQUEST_BODY",
  Response: "RESPONSE",
  ResponseHeader: "RESPONSE_HEADER",
  ResponseBody: "RESPONSE_BODY",
} as const;
export type TypeAmazonApiGatewayDocumentationApi =
  | (typeof TypeAmazonApiGatewayDocumentationApi)[keyof typeof TypeAmazonApiGatewayDocumentationApi]
  | (string & {});

export const typeAmazonApiGatewayDocumentationApiSchema: EnumSchema<TypeAmazonApiGatewayDocumentationApi> =
  s.enumOf<TypeAmazonApiGatewayDocumentationApi>(TypeAmazonApiGatewayDocumentationApi);
