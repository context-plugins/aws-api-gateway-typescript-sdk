import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apigatewayBadRequestExceptionSchema,
  type ApigatewayBadRequestException,
} from "../models/apigateway-bad-request-exception.js";
import {
  apigatewayConflictExceptionSchema,
  type ApigatewayConflictException,
} from "../models/apigateway-conflict-exception.js";
import {
  apigatewayNotFoundExceptionSchema,
  type ApigatewayNotFoundException,
} from "../models/apigateway-not-found-exception.js";
import {
  apigatewayTooManyRequestsExceptionSchema,
  type ApigatewayTooManyRequestsException,
} from "../models/apigateway-too-many-requests-exception.js";
import { authorizerSchema, type Authorizer } from "../models/authorizer.js";
import { authorizersSchema, type Authorizers } from "../models/authorizers.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAuthorizerResponseSchema,
  type CreateAuthorizerResponse,
} from "../models/create-authorizer-response.js";
import {
  getAuthorizerResponseSchema,
  type GetAuthorizerResponse,
} from "../models/get-authorizer-response.js";
import {
  getAuthorizersResponseSchema,
  type GetAuthorizersResponse,
} from "../models/get-authorizers-response.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restapisAuthorizersRequestTestInvokeAuthorizerSchema,
  type RestapisAuthorizersRequestTestInvokeAuthorizer,
} from "../models/restapis-authorizers-request-test-invoke-authorizer.js";
import {
  restapisAuthorizersRequestUpdateAuthorizerSchema,
  type RestapisAuthorizersRequestUpdateAuthorizer,
} from "../models/restapis-authorizers-request-update-authorizer.js";
import {
  restapisAuthorizersRequestSchema,
  type RestapisAuthorizersRequest,
} from "../models/restapis-authorizers-request.js";
import {
  testInvokeAuthorizerResponseSchema,
  type TestInvokeAuthorizerResponse,
} from "../models/test-invoke-authorizer-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateAuthorizerResponseSchema,
  type UpdateAuthorizerResponse,
} from "../models/update-authorizer-response.js";
import {
  v2ApisAuthorizersRequestUpdateAuthorizerSchema,
  type V2ApisAuthorizersRequestUpdateAuthorizer,
} from "../models/v2-apis-authorizers-request-update-authorizer.js";
import {
  v2ApisAuthorizersRequestSchema,
  type V2ApisAuthorizersRequest,
} from "../models/v2-apis-authorizers-request.js";
import type { Servers } from "../servers.js";

export class AuthorizersApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Authorizer
   *
   * @remarks
   * Adds a new Authorizer resource to an existing RestApi resource.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.CreateAuthorizerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAuthorizer(
    request: AuthorizersApi.CreateAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<Authorizer, AuthorizersApi.CreateAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/authorizers"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisAuthorizersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: authorizerSchema },
        errorFactory: AuthorizersApi.CreateAuthorizerError,
      },
      options,
    );
  }

  /**
   * Create Authorizer
   *
   * @remarks
   * Creates an Authorizer for an API.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAuthorizerAmazonApiGatewayAuthorizersApi(
    request: AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateAuthorizerResponse,
    AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/authorizers"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisAuthorizersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAuthorizerResponseSchema },
        errorFactory: AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError,
      },
      options,
    );
  }

  /**
   * Delete Authorizer
   *
   * @remarks
   * Deletes an existing Authorizer resource.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.DeleteAuthorizerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAuthorizer(
    request: AuthorizersApi.DeleteAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<string, AuthorizersApi.DeleteAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/authorizers/{authorizerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "authorizerId", value: request.authorizerId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: AuthorizersApi.DeleteAuthorizerError,
      },
      options,
    );
  }

  /**
   * Delete Authorizer
   *
   * @remarks
   * Deletes an Authorizer.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAuthorizerAmazonApiGatewayAuthorizersApi(
    request: AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiRequest,
    options?: RequestOptions,
  ): ApiPromise<string, AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/authorizers/{AuthorizerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "AuthorizerId", value: request.authorizerId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError,
      },
      options,
    );
  }

  /**
   * Get Authorizer
   *
   * @remarks
   * Describe an existing Authorizer resource.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.GetAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuthorizer(
    request: AuthorizersApi.GetAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<Authorizer, AuthorizersApi.GetAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/authorizers/{authorizerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "authorizerId", value: request.authorizerId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: authorizerSchema },
        errorFactory: AuthorizersApi.GetAuthorizerError,
      },
      options,
    );
  }

  /**
   * Get Authorizer
   *
   * @remarks
   * Gets an Authorizer.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuthorizerAmazonApiGatewayAuthorizersApi(
    request: AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAuthorizerResponse, AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/authorizers/{AuthorizerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "AuthorizerId", value: request.authorizerId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAuthorizerResponseSchema },
        errorFactory: AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError,
      },
      options,
    );
  }

  /**
   * Get Authorizers
   *
   * @remarks
   * Describe an existing Authorizers resource.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.GetAuthorizersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuthorizers(
    request: AuthorizersApi.GetAuthorizersRequest,
    options?: RequestOptions,
  ): ApiPromise<Authorizers, AuthorizersApi.GetAuthorizersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/authorizers"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: authorizersSchema },
        errorFactory: AuthorizersApi.GetAuthorizersError,
      },
      options,
    );
  }

  /**
   * Get Authorizers
   *
   * @remarks
   * Gets the Authorizers for an API.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuthorizersAmazonApiGatewayAuthorizersApi(
    request: AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAuthorizersResponse, AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/authorizers"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAuthorizersResponseSchema },
        errorFactory: AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError,
      },
      options,
    );
  }

  /**
   * Test Invoke Authorizer
   *
   * @remarks
   * Simulate the execution of an Authorizer in your RestApi with headers, parameters, and an
   * incoming request body.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.TestInvokeAuthorizerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  testInvokeAuthorizer(
    request: AuthorizersApi.TestInvokeAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<TestInvokeAuthorizerResponse, AuthorizersApi.TestInvokeAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/authorizers/{authorizerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "authorizerId", value: request.authorizerId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisAuthorizersRequestTestInvokeAuthorizerSchema)),
        },
      },
      {
        success: { kind: "json", schema: testInvokeAuthorizerResponseSchema },
        errorFactory: AuthorizersApi.TestInvokeAuthorizerError,
      },
      options,
    );
  }

  /**
   * Update Authorizer
   *
   * @remarks
   * Updates an existing Authorizer resource.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.UpdateAuthorizerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAuthorizer(
    request: AuthorizersApi.UpdateAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<Authorizer, AuthorizersApi.UpdateAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/authorizers/{authorizerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "authorizerId", value: request.authorizerId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisAuthorizersRequestUpdateAuthorizerSchema)),
        },
      },
      {
        success: { kind: "json", schema: authorizerSchema },
        errorFactory: AuthorizersApi.UpdateAuthorizerError,
      },
      options,
    );
  }

  /**
   * Update Authorizer
   *
   * @remarks
   * Updates an Authorizer.
   *
   * @returns Success
   *
   * @throws {@link AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAuthorizerAmazonApiGatewayAuthorizersApi(
    request: AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateAuthorizerResponse,
    AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/authorizers/{AuthorizerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "AuthorizerId", value: request.authorizerId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisAuthorizersRequestUpdateAuthorizerSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAuthorizerResponseSchema },
        errorFactory: AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError,
      },
      options,
    );
  }
}

export namespace AuthorizersApi {
  export type CreateAuthorizerRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    body?: RestapisAuthorizersRequest;
  };

  export class CreateAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAuthorizerError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreateAuthorizerAmazonApiGatewayAuthorizersApiRequest = {
    /** The API identifier. */
    apiId: string;
    body?: V2ApisAuthorizersRequest;
  };

  export class CreateAuthorizerAmazonApiGatewayAuthorizersApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAuthorizerAmazonApiGatewayAuthorizersApiError> = [
      {
        on: 400,
        kind: "apigatewayBadRequestException",
        decode: { kind: "json", schema: apigatewayBadRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "apigatewayConflictException",
        decode: { kind: "json", schema: apigatewayConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "apigatewayNotFoundException",
        decode: { kind: "json", schema: apigatewayNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DeleteAuthorizerRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the Authorizer resource. */
    authorizerId: string;
  };

  export class DeleteAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAuthorizerError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DeleteAuthorizerAmazonApiGatewayAuthorizersApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The authorizer identifier. */
    authorizerId: string;
  };

  export class DeleteAuthorizerAmazonApiGatewayAuthorizersApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAuthorizerAmazonApiGatewayAuthorizersApiError> = [
      {
        on: 404,
        kind: "apigatewayNotFoundException",
        decode: { kind: "json", schema: apigatewayNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type GetAuthorizerRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the Authorizer resource. */
    authorizerId: string;
  };

  export class GetAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAuthorizerError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetAuthorizerAmazonApiGatewayAuthorizersApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The authorizer identifier. */
    authorizerId: string;
  };

  export class GetAuthorizerAmazonApiGatewayAuthorizersApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAuthorizerAmazonApiGatewayAuthorizersApiError> = [
      {
        on: 404,
        kind: "apigatewayNotFoundException",
        decode: { kind: "json", schema: apigatewayNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type GetAuthorizersRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
  };

  export class GetAuthorizersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAuthorizersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetAuthorizersAmazonApiGatewayAuthorizersApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class GetAuthorizersAmazonApiGatewayAuthorizersApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAuthorizersAmazonApiGatewayAuthorizersApiError> = [
      {
        on: 400,
        kind: "apigatewayBadRequestException",
        decode: { kind: "json", schema: apigatewayBadRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "apigatewayNotFoundException",
        decode: { kind: "json", schema: apigatewayNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type TestInvokeAuthorizerRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies a test invoke authorizer request's Authorizer ID. */
    authorizerId: string;
    body?: RestapisAuthorizersRequestTestInvokeAuthorizer;
  };

  export class TestInvokeAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestInvokeAuthorizerError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateAuthorizerRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the Authorizer resource. */
    authorizerId: string;
    body?: RestapisAuthorizersRequestUpdateAuthorizer;
  };

  export class UpdateAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAuthorizerError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateAuthorizerAmazonApiGatewayAuthorizersApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The authorizer identifier. */
    authorizerId: string;
    body?: V2ApisAuthorizersRequestUpdateAuthorizer;
  };

  export class UpdateAuthorizerAmazonApiGatewayAuthorizersApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAuthorizerAmazonApiGatewayAuthorizersApiError> = [
      {
        on: 400,
        kind: "apigatewayBadRequestException",
        decode: { kind: "json", schema: apigatewayBadRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "apigatewayConflictException",
        decode: { kind: "json", schema: apigatewayConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "apigatewayNotFoundException",
        decode: { kind: "json", schema: apigatewayNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }
}
