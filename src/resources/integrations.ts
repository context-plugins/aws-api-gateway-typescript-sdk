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
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createIntegrationResultSchema,
  type CreateIntegrationResult,
} from "../models/create-integration-result.js";
import { getIntegrationResultSchema, type GetIntegrationResult } from "../models/get-integration-result.js";
import {
  getIntegrationsResponseSchema,
  type GetIntegrationsResponse,
} from "../models/get-integrations-response.js";
import { integrationResponseSchema, type IntegrationResponse } from "../models/integration-response.js";
import { integrationSchema, type Integration } from "../models/integration.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restapisResourcesMethodsHttpMethodIntegrationRequestUpdateIntegrationSchema,
  type RestapisResourcesMethodsHttpMethodIntegrationRequestUpdateIntegration,
} from "../models/restapis-resources-methods-http-method-integration-request-update-integration.js";
import {
  restapisResourcesMethodsHttpMethodIntegrationRequestSchema,
  type RestapisResourcesMethodsHttpMethodIntegrationRequest,
} from "../models/restapis-resources-methods-http-method-integration-request.js";
import {
  restapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestVariantSxpihdSchema,
  type RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestVariantSxpihd,
} from "../models/restapis-resources-methods-http-method-integration-responses-status-code-request-variant-sxpihd.js";
import {
  restapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestSchema,
  type RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequest,
} from "../models/restapis-resources-methods-http-method-integration-responses-status-code-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateIntegrationResultSchema,
  type UpdateIntegrationResult,
} from "../models/update-integration-result.js";
import {
  v2ApisIntegrationsRequestUpdateIntegrationSchema,
  type V2ApisIntegrationsRequestUpdateIntegration,
} from "../models/v2-apis-integrations-request-update-integration.js";
import {
  v2ApisIntegrationsRequestSchema,
  type V2ApisIntegrationsRequest,
} from "../models/v2-apis-integrations-request.js";
import type { Servers } from "../servers.js";

export class Integrations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Integration
   *
   * @remarks
   * Creates an Integration.
   *
   * @returns Success
   *
   * @throws {@link Integrations.CreateIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIntegration(
    request: Integrations.CreateIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateIntegrationResult, Integrations.CreateIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/integrations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisIntegrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIntegrationResultSchema },
        errorFactory: Integrations.CreateIntegrationError,
      },
      options,
    );
  }

  /**
   * Delete Integration
   *
   * @remarks
   * Represents a delete integration.
   *
   * @returns Success
   *
   * @throws {@link Integrations.DeleteIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIntegration(
    request: Integrations.DeleteIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Integrations.DeleteIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Integrations.DeleteIntegrationError,
      },
      options,
    );
  }

  /**
   * Delete Integration Response
   *
   * @remarks
   * Represents a delete integration response.
   *
   * @returns Success
   *
   * @throws {@link Integrations.DeleteIntegrationResponse2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIntegrationResponse2(
    request: Integrations.DeleteIntegrationResponse2Request,
    options?: RequestOptions,
  ): ApiPromise<string, Integrations.DeleteIntegrationResponse2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration/responses/{statusCode}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
          { name: "statusCode", value: request.statusCode, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Integrations.DeleteIntegrationResponse2Error,
      },
      options,
    );
  }

  /**
   * Delete Integration
   *
   * @remarks
   * Deletes an Integration.
   *
   * @returns Success
   *
   * @throws {@link Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIntegrationAmazonApiGatewayIntegrationsApi(
    request: Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/integrations/{IntegrationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "IntegrationId", value: request.integrationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError,
      },
      options,
    );
  }

  /**
   * Get Integration
   *
   * @remarks
   * Get the integration settings.
   *
   * @returns Success
   *
   * @throws {@link Integrations.GetIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegration(
    request: Integrations.GetIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<Integration, Integrations.GetIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: integrationSchema },
        errorFactory: Integrations.GetIntegrationError,
      },
      options,
    );
  }

  /**
   * Get Integration Response
   *
   * @remarks
   * Represents a get integration response.
   *
   * @returns Success
   *
   * @throws {@link Integrations.GetIntegrationResponse2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegrationResponse2(
    request: Integrations.GetIntegrationResponse2Request,
    options?: RequestOptions,
  ): ApiPromise<IntegrationResponse, Integrations.GetIntegrationResponse2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration/responses/{statusCode}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
          { name: "statusCode", value: request.statusCode, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: integrationResponseSchema },
        errorFactory: Integrations.GetIntegrationResponse2Error,
      },
      options,
    );
  }

  /**
   * Get Integration
   *
   * @remarks
   * Gets an Integration.
   *
   * @returns Success
   *
   * @throws {@link Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegrationAmazonApiGatewayIntegrationsApi(
    request: Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIntegrationResult, Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/integrations/{IntegrationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "IntegrationId", value: request.integrationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIntegrationResultSchema },
        errorFactory: Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError,
      },
      options,
    );
  }

  /**
   * Get Integrations
   *
   * @remarks
   * Gets the Integrations for an API.
   *
   * @returns Success
   *
   * @throws {@link Integrations.GetIntegrationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegrations(
    request: Integrations.GetIntegrationsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIntegrationsResponse, Integrations.GetIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/integrations"),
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
        success: { kind: "json", schema: getIntegrationsResponseSchema },
        errorFactory: Integrations.GetIntegrationsError,
      },
      options,
    );
  }

  /**
   * Put Integration
   *
   * @remarks
   * Sets up a method's integration.
   *
   * @returns Success
   *
   * @throws {@link Integrations.PutIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putIntegration(
    request: Integrations.PutIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<Integration, Integrations.PutIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisResourcesMethodsHttpMethodIntegrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: integrationSchema },
        errorFactory: Integrations.PutIntegrationError,
      },
      options,
    );
  }

  /**
   * Put Integration Response
   *
   * @remarks
   * Represents a put integration.
   *
   * @returns Success
   *
   * @throws {@link Integrations.PutIntegrationResponseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putIntegrationResponse(
    request: Integrations.PutIntegrationResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<IntegrationResponse, Integrations.PutIntegrationResponseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration/responses/{statusCode}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
          { name: "statusCode", value: request.statusCode, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => restapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: integrationResponseSchema },
        errorFactory: Integrations.PutIntegrationResponseError,
      },
      options,
    );
  }

  /**
   * Update Integration
   *
   * @remarks
   * Represents an update integration.
   *
   * @returns Success
   *
   * @throws {@link Integrations.UpdateIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateIntegration(
    request: Integrations.UpdateIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<Integration, Integrations.UpdateIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => restapisResourcesMethodsHttpMethodIntegrationRequestUpdateIntegrationSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: integrationSchema },
        errorFactory: Integrations.UpdateIntegrationError,
      },
      options,
    );
  }

  /**
   * Update Integration Response
   *
   * @remarks
   * Represents an update integration response.
   *
   * @returns Success
   *
   * @throws {@link Integrations.UpdateIntegrationResponse2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateIntegrationResponse2(
    request: Integrations.UpdateIntegrationResponse2Request,
    options?: RequestOptions,
  ): ApiPromise<IntegrationResponse, Integrations.UpdateIntegrationResponse2Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration/responses/{statusCode}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
          { name: "statusCode", value: request.statusCode, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() =>
              restapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestVariantSxpihdSchema,
            ),
          ),
        },
      },
      {
        success: { kind: "json", schema: integrationResponseSchema },
        errorFactory: Integrations.UpdateIntegrationResponse2Error,
      },
      options,
    );
  }

  /**
   * Update Integration
   *
   * @remarks
   * Updates an Integration.
   *
   * @returns Success
   *
   * @throws {@link Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateIntegrationAmazonApiGatewayIntegrationsApi(
    request: Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateIntegrationResult, Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/integrations/{IntegrationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "IntegrationId", value: request.integrationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisIntegrationsRequestUpdateIntegrationSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateIntegrationResultSchema },
        errorFactory: Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError,
      },
      options,
    );
  }
}

export namespace Integrations {
  export type CreateIntegrationRequest = {
    /** The API identifier. */
    apiId: string;
    body?: V2ApisIntegrationsRequest;
  };

  export class CreateIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIntegrationError> = [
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

  export type DeleteIntegrationRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies a delete integration request's resource identifier. */
    resourceId: string;
    /** Specifies a delete integration request's HTTP method. */
    httpMethod: string;
  };

  export class DeleteIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegrationError> = [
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

  export type DeleteIntegrationResponse2Request = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies a delete integration response request's resource identifier. */
    resourceId: string;
    /** Specifies a delete integration response request's HTTP method. */
    httpMethod: string;
    /** Specifies a delete integration response request's status code. */
    statusCode: string;
  };

  export class DeleteIntegrationResponse2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegrationResponse2Error> = [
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

  export type DeleteIntegrationAmazonApiGatewayIntegrationsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The integration ID. */
    integrationId: string;
  };

  export class DeleteIntegrationAmazonApiGatewayIntegrationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegrationAmazonApiGatewayIntegrationsApiError> = [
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

  export type GetIntegrationRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies a get integration request's resource identifier */
    resourceId: string;
    /** Specifies a get integration request's HTTP method. */
    httpMethod: string;
  };

  export class GetIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationError> = [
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

  export type GetIntegrationResponse2Request = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies a get integration response request's resource identifier. */
    resourceId: string;
    /** Specifies a get integration response request's HTTP method. */
    httpMethod: string;
    /** Specifies a get integration response request's status code. */
    statusCode: string;
  };

  export class GetIntegrationResponse2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationResponse2Error> = [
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

  export type GetIntegrationAmazonApiGatewayIntegrationsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The integration ID. */
    integrationId: string;
  };

  export class GetIntegrationAmazonApiGatewayIntegrationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationAmazonApiGatewayIntegrationsApiError> = [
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

  export type GetIntegrationsRequest = {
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

  export class GetIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationsError> = [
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

  export type PutIntegrationRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies a put integration request's resource ID. */
    resourceId: string;
    /** Specifies the HTTP method for the integration. */
    httpMethod: string;
    body?: RestapisResourcesMethodsHttpMethodIntegrationRequest;
  };

  export class PutIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutIntegrationError> = [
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

  export type PutIntegrationResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies a put integration response request's resource identifier. */
    resourceId: string;
    /** Specifies a put integration response request's HTTP method. */
    httpMethod: string;
    /**
     * Specifies the status code that is used to map the integration response to an existing
     * MethodResponse.
     */
    statusCode: string;
    body?: RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequest;
  };

  export class PutIntegrationResponseError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutIntegrationResponseError> = [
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

  export type UpdateIntegrationRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Represents an update integration request's resource identifier. */
    resourceId: string;
    /** Represents an update integration request's HTTP method. */
    httpMethod: string;
    body?: RestapisResourcesMethodsHttpMethodIntegrationRequestUpdateIntegration;
  };

  export class UpdateIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIntegrationError> = [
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

  export type UpdateIntegrationResponse2Request = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies an update integration response request's resource identifier. */
    resourceId: string;
    /** Specifies an update integration response request's HTTP method. */
    httpMethod: string;
    /** Specifies an update integration response request's status code. */
    statusCode: string;
    body?: RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestVariantSxpihd;
  };

  export class UpdateIntegrationResponse2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIntegrationResponse2Error> = [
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

  export type UpdateIntegrationAmazonApiGatewayIntegrationsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The integration ID. */
    integrationId: string;
    body?: V2ApisIntegrationsRequestUpdateIntegration;
  };

  export class UpdateIntegrationAmazonApiGatewayIntegrationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIntegrationAmazonApiGatewayIntegrationsApiError> = [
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
