import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeGetDocumentationParts = {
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
export type TypeGetDocumentationParts =
  | (typeof TypeGetDocumentationParts)[keyof typeof TypeGetDocumentationParts]
  | (string & {});

export const typeGetDocumentationPartsSchema: EnumSchema<TypeGetDocumentationParts> =
  s.enumOf<TypeGetDocumentationParts>(TypeGetDocumentationParts);
