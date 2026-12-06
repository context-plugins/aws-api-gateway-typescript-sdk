import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  integrationAmazonApiGatewayMethodsApiSchema,
  type IntegrationAmazonApiGatewayMethodsApi,
} from "./integration-amazon-api-gateway-methods-api.js";
import { methodResponseSchema, type MethodResponse } from "./method-response.js";

export type Method = {
  /** The method's HTTP verb. */
  httpMethod?: string;
  /**
   * The method's authorization type. Valid values are NONE for open access, AWS_IAM for using AWS
   * IAM permissions, CUSTOM for using a custom authorizer, or COGNITO_USER_POOLS for using a
   * Cognito user pool.
   */
  authorizationType?: string;
  /**
   * The identifier of an Authorizer to use on this method. The authorizationType must be CUSTOM.
   */
  authorizerId?: string;
  /** A boolean flag specifying whether a valid ApiKey is required to invoke this method. */
  apiKeyRequired?: boolean;
  /** The identifier of a RequestValidator for request validation. */
  requestValidatorId?: string;
  /**
   * A human-friendly operation identifier for the method. For example, you can assign the
   * operationName of ListPets for the GET /pets method in the PetStore example.
   */
  operationName?: string;
  /**
   * A key-value map defining required or optional method request parameters that can be accepted by
   * API Gateway. A key is a method request parameter name matching the pattern of
   * method.request.{location}.{name}, where location is querystring, path, or header and name is a
   * valid and unique parameter name. The value associated with the key is a Boolean flag indicating
   * whether the parameter is required (true) or optional (false). The method request parameter
   * names defined here are available in Integration to be mapped to integration request parameters
   * or templates.
   */
  requestParameters?: Record<string, boolean>;
  /**
   * A key-value map specifying data schemas, represented by Model resources, (as the mapped value)
   * of the request payloads of given content types (as the mapping key).
   */
  requestModels?: Record<string, string>;
  /** Gets a method response associated with a given HTTP status code. */
  methodResponses?: Record<string, MethodResponse>;
  methodIntegration?: IntegrationAmazonApiGatewayMethodsApi;
  /**
   * A list of authorization scopes configured on the method. The scopes are used with a
   * COGNITO_USER_POOLS authorizer to authorize the method invocation. The authorization works by
   * matching the method scopes against the scopes parsed from the access token in the incoming
   * request. The method invocation is authorized if any method scopes matches a claimed scope in
   * the access token. Otherwise, the invocation is not authorized. When the method scope is
   * configured, the client must provide an access token instead of an identity token for
   * authorization purposes.
   */
  authorizationScopes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const methodSchema: Schema<Method> = s.object<Method>(
  {
    httpMethod: s.optional(s.string()),
    authorizationType: s.optional(s.string()),
    authorizerId: s.optional(s.string()),
    apiKeyRequired: s.optional(s.boolean()),
    requestValidatorId: s.optional(s.string()),
    operationName: s.optional(s.string()),
    requestParameters: s.optional(s.record(s.string(), s.boolean())),
    requestModels: s.optional(s.record(s.string(), s.string())),
    methodResponses: s.optional(
      s.record(
        s.string(),
        s.lazy(() => methodResponseSchema),
      ),
    ),
    methodIntegration: s.optional(s.lazy(() => integrationAmazonApiGatewayMethodsApiSchema)),
    authorizationScopes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
