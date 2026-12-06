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
import {
  createIntegrationResponseResponseSchema,
  type CreateIntegrationResponseResponse,
} from "../models/create-integration-response-response.js";
import {
  getIntegrationResponseResponseSchema,
  type GetIntegrationResponseResponse,
} from "../models/get-integration-response-response.js";
import {
  getIntegrationResponsesResponseSchema,
  type GetIntegrationResponsesResponse,
} from "../models/get-integration-responses-response.js";
import {
  updateIntegrationResponseResponseSchema,
  type UpdateIntegrationResponseResponse,
} from "../models/update-integration-response-response.js";
import {
  v2ApisIntegrationsIntegrationresponsesIntegrationResponseIdRequestSchema,
  type V2ApisIntegrationsIntegrationresponsesIntegrationResponseIdRequest,
} from "../models/v2-apis-integrations-integrationresponses-integration-response-id-request.js";
import {
  v2ApisIntegrationsIntegrationresponsesRequestSchema,
  type V2ApisIntegrationsIntegrationresponsesRequest,
} from "../models/v2-apis-integrations-integrationresponses-request.js";
import type { Servers } from "../servers.js";

export class Integrationresponses {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Integration Response
   *
   * @remarks
   * Creates an IntegrationResponses.
   *
   * @returns Success
   *
   * @throws {@link Integrationresponses.CreateIntegrationResponseError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIntegrationResponse(
    request: Integrationresponses.CreateIntegrationResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateIntegrationResponseResponse, Integrationresponses.CreateIntegrationResponseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses",
        ),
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
          schema: s.optional(s.lazy(() => v2ApisIntegrationsIntegrationresponsesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIntegrationResponseResponseSchema },
        errorFactory: Integrationresponses.CreateIntegrationResponseError,
      },
      options,
    );
  }

  /**
   * Delete Integration Response
   *
   * @remarks
   * Deletes an IntegrationResponses.
   *
   * @returns Success
   *
   * @throws {@link Integrationresponses.DeleteIntegrationResponseError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIntegrationResponse(
    request: Integrationresponses.DeleteIntegrationResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Integrationresponses.DeleteIntegrationResponseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses/{IntegrationResponseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "IntegrationId", value: request.integrationId, schema: s.string() },
          { name: "IntegrationResponseId", value: request.integrationResponseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Integrationresponses.DeleteIntegrationResponseError,
      },
      options,
    );
  }

  /**
   * Get Integration Response
   *
   * @remarks
   * Gets an IntegrationResponses.
   *
   * @returns Success
   *
   * @throws {@link Integrationresponses.GetIntegrationResponseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegrationResponse(
    request: Integrationresponses.GetIntegrationResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIntegrationResponseResponse, Integrationresponses.GetIntegrationResponseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses/{IntegrationResponseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "IntegrationId", value: request.integrationId, schema: s.string() },
          { name: "IntegrationResponseId", value: request.integrationResponseId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIntegrationResponseResponseSchema },
        errorFactory: Integrationresponses.GetIntegrationResponseError,
      },
      options,
    );
  }

  /**
   * Get Integration Responses
   *
   * @remarks
   * Gets the IntegrationResponses for an Integration.
   *
   * @returns Success
   *
   * @throws {@link Integrationresponses.GetIntegrationResponsesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegrationResponses(
    request: Integrationresponses.GetIntegrationResponsesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIntegrationResponsesResponse, Integrationresponses.GetIntegrationResponsesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "IntegrationId", value: request.integrationId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIntegrationResponsesResponseSchema },
        errorFactory: Integrationresponses.GetIntegrationResponsesError,
      },
      options,
    );
  }

  /**
   * Update Integration Response
   *
   * @remarks
   * Updates an IntegrationResponses.
   *
   * @returns Success
   *
   * @throws {@link Integrationresponses.UpdateIntegrationResponseError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateIntegrationResponse(
    request: Integrationresponses.UpdateIntegrationResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateIntegrationResponseResponse, Integrationresponses.UpdateIntegrationResponseError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses/{IntegrationResponseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "IntegrationId", value: request.integrationId, schema: s.string() },
          { name: "IntegrationResponseId", value: request.integrationResponseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v2ApisIntegrationsIntegrationresponsesIntegrationResponseIdRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateIntegrationResponseResponseSchema },
        errorFactory: Integrationresponses.UpdateIntegrationResponseError,
      },
      options,
    );
  }
}

export namespace Integrationresponses {
  export type CreateIntegrationResponseRequest = {
    /** The API identifier. */
    apiId: string;
    /** The integration ID. */
    integrationId: string;
    body?: V2ApisIntegrationsIntegrationresponsesRequest;
  };

  export class CreateIntegrationResponseError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIntegrationResponseError> = [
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

  export type DeleteIntegrationResponseRequest = {
    /** The API identifier. */
    apiId: string;
    /** The integration ID. */
    integrationId: string;
    /** The integration response ID. */
    integrationResponseId: string;
  };

  export class DeleteIntegrationResponseError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegrationResponseError> = [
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

  export type GetIntegrationResponseRequest = {
    /** The API identifier. */
    apiId: string;
    /** The integration ID. */
    integrationId: string;
    /** The integration response ID. */
    integrationResponseId: string;
  };

  export class GetIntegrationResponseError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationResponseError> = [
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

  export type GetIntegrationResponsesRequest = {
    /** The API identifier. */
    apiId: string;
    /** The integration ID. */
    integrationId: string;
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class GetIntegrationResponsesError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationResponsesError> = [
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

  export type UpdateIntegrationResponseRequest = {
    /** The API identifier. */
    apiId: string;
    /** The integration ID. */
    integrationId: string;
    /** The integration response ID. */
    integrationResponseId: string;
    body?: V2ApisIntegrationsIntegrationresponsesIntegrationResponseIdRequest;
  };

  export class UpdateIntegrationResponseError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIntegrationResponseError> = [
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
