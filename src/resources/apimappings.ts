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
  createApiMappingResponseSchema,
  type CreateApiMappingResponse,
} from "../models/create-api-mapping-response.js";
import {
  getApiMappingResponseSchema,
  type GetApiMappingResponse,
} from "../models/get-api-mapping-response.js";
import {
  getApiMappingsResponseSchema,
  type GetApiMappingsResponse,
} from "../models/get-api-mappings-response.js";
import {
  updateApiMappingResponseSchema,
  type UpdateApiMappingResponse,
} from "../models/update-api-mapping-response.js";
import {
  v2DomainnamesApimappingsRequestUpdateApiMappingSchema,
  type V2DomainnamesApimappingsRequestUpdateApiMapping,
} from "../models/v2-domainnames-apimappings-request-update-api-mapping.js";
import {
  v2DomainnamesApimappingsRequestSchema,
  type V2DomainnamesApimappingsRequest,
} from "../models/v2-domainnames-apimappings-request.js";
import type { Servers } from "../servers.js";

export class Apimappings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Api Mapping
   *
   * @remarks
   * Creates an API mapping.
   *
   * @returns Success
   *
   * @throws {@link Apimappings.CreateApiMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApiMapping(
    request: Apimappings.CreateApiMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateApiMappingResponse, Apimappings.CreateApiMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/apimappings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainnamesApimappingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createApiMappingResponseSchema },
        errorFactory: Apimappings.CreateApiMappingError,
      },
      options,
    );
  }

  /**
   * Delete Api Mapping
   *
   * @remarks
   * Deletes an API mapping.
   *
   * @returns Success
   *
   * @throws {@link Apimappings.DeleteApiMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApiMapping(
    request: Apimappings.DeleteApiMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Apimappings.DeleteApiMappingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/apimappings/{ApiMappingId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiMappingId", value: request.apiMappingId, schema: s.string() },
          { name: "DomainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Apimappings.DeleteApiMappingError,
      },
      options,
    );
  }

  /**
   * Get Api Mapping
   *
   * @remarks
   * Gets an API mapping.
   *
   * @returns Success
   *
   * @throws {@link Apimappings.GetApiMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiMapping(
    request: Apimappings.GetApiMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApiMappingResponse, Apimappings.GetApiMappingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/apimappings/{ApiMappingId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiMappingId", value: request.apiMappingId, schema: s.string() },
          { name: "DomainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApiMappingResponseSchema },
        errorFactory: Apimappings.GetApiMappingError,
      },
      options,
    );
  }

  /**
   * Get Api Mappings
   *
   * @remarks
   * Gets API mappings.
   *
   * @returns Success
   *
   * @throws {@link Apimappings.GetApiMappingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiMappings(
    request: Apimappings.GetApiMappingsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApiMappingsResponse, Apimappings.GetApiMappingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/apimappings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApiMappingsResponseSchema },
        errorFactory: Apimappings.GetApiMappingsError,
      },
      options,
    );
  }

  /**
   * Update Api Mapping
   *
   * @remarks
   * The API mapping.
   *
   * @returns Success
   *
   * @throws {@link Apimappings.UpdateApiMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApiMapping(
    request: Apimappings.UpdateApiMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateApiMappingResponse, Apimappings.UpdateApiMappingError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/apimappings/{ApiMappingId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiMappingId", value: request.apiMappingId, schema: s.string() },
          { name: "DomainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainnamesApimappingsRequestUpdateApiMappingSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateApiMappingResponseSchema },
        errorFactory: Apimappings.UpdateApiMappingError,
      },
      options,
    );
  }
}

export namespace Apimappings {
  export type CreateApiMappingRequest = {
    /** The domain name. */
    domainName: string;
    body?: V2DomainnamesApimappingsRequest;
  };

  export class CreateApiMappingError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApiMappingError> = [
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

  export type DeleteApiMappingRequest = {
    /** The API mapping identifier. */
    apiMappingId: string;
    /** The domain name. */
    domainName: string;
  };

  export class DeleteApiMappingError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiMappingError> = [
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

  export type GetApiMappingRequest = {
    /** The API mapping identifier. */
    apiMappingId: string;
    /** The domain name. */
    domainName: string;
  };

  export class GetApiMappingError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiMappingError> = [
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

  export type GetApiMappingsRequest = {
    /** The domain name. */
    domainName: string;
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class GetApiMappingsError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiMappingsError> = [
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

  export type UpdateApiMappingRequest = {
    /** The API mapping identifier. */
    apiMappingId: string;
    /** The domain name. */
    domainName: string;
    body?: V2DomainnamesApimappingsRequestUpdateApiMapping;
  };

  export class UpdateApiMappingError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApiMappingError> = [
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
