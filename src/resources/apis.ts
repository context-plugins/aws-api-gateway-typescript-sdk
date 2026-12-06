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
import { createApiResponseSchema, type CreateApiResponse } from "../models/create-api-response.js";
import { getApiResponseSchema, type GetApiResponse } from "../models/get-api-response.js";
import { getApisResponseSchema, type GetApisResponse } from "../models/get-apis-response.js";
import { importApiResponseSchema, type ImportApiResponse } from "../models/import-api-response.js";
import { reimportApiResponseSchema, type ReimportApiResponse } from "../models/reimport-api-response.js";
import { updateApiResponseSchema, type UpdateApiResponse } from "../models/update-api-response.js";
import {
  v2ApisRequestUpdateApiSchema,
  type V2ApisRequestUpdateApi,
} from "../models/v2-apis-request-update-api.js";
import {
  v2ApisRequestWithBodySchema,
  type V2ApisRequestWithBody,
} from "../models/v2-apis-request-with-body.js";
import { v2ApisRequestSchema, type V2ApisRequest } from "../models/v2-apis-request.js";
import type { Servers } from "../servers.js";

export class Apis {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Api
   *
   * @remarks
   * Creates an Api resource.
   *
   * @returns Success
   *
   * @throws {@link Apis.CreateApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApi(
    request: Apis.CreateApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateApiResponse, Apis.CreateApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/apis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => v2ApisRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createApiResponseSchema },
        errorFactory: Apis.CreateApiError,
      },
      options,
    );
  }

  /**
   * Delete Api
   *
   * @remarks
   * Deletes an Api resource.
   *
   * @returns Success
   *
   * @throws {@link Apis.DeleteApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApi(
    request: Apis.DeleteApiRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Apis.DeleteApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Apis.DeleteApiError,
      },
      options,
    );
  }

  /**
   * Get Api
   *
   * @remarks
   * Gets an Api resource.
   *
   * @returns Success
   *
   * @throws {@link Apis.GetApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApi(
    request: Apis.GetApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApiResponse, Apis.GetApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApiResponseSchema },
        errorFactory: Apis.GetApiError,
      },
      options,
    );
  }

  /**
   * Get Apis
   *
   * @remarks
   * Gets a collection of Api resources.
   *
   * @returns Success
   *
   * @throws {@link Apis.GetApisError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApis(
    request: Apis.GetApisRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetApisResponse, Apis.GetApisError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApisResponseSchema },
        errorFactory: Apis.GetApisError,
      },
      options,
    );
  }

  /**
   * Import Api
   *
   * @remarks
   * Imports an API.
   *
   * @returns Success
   *
   * @throws {@link Apis.ImportApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importApi(
    request: Apis.ImportApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ImportApiResponse, Apis.ImportApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/apis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "basepath", value: request.basepath, schema: s.optional(s.string()) },
          { name: "failOnWarnings", value: request.failOnWarnings, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisRequestWithBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: importApiResponseSchema },
        errorFactory: Apis.ImportApiError,
      },
      options,
    );
  }

  /**
   * Reimport Api
   *
   * @remarks
   * Puts an Api resource.
   *
   * @returns Success
   *
   * @throws {@link Apis.ReimportApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  reimportApi(
    request: Apis.ReimportApiRequest,
    options?: RequestOptions,
  ): ApiPromise<ReimportApiResponse, Apis.ReimportApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [
          { name: "basepath", value: request.basepath, schema: s.optional(s.string()) },
          { name: "failOnWarnings", value: request.failOnWarnings, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisRequestWithBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: reimportApiResponseSchema },
        errorFactory: Apis.ReimportApiError,
      },
      options,
    );
  }

  /**
   * Update Api
   *
   * @remarks
   * Updates an Api resource.
   *
   * @returns Success
   *
   * @throws {@link Apis.UpdateApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApi(
    request: Apis.UpdateApiRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateApiResponse, Apis.UpdateApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisRequestUpdateApiSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateApiResponseSchema },
        errorFactory: Apis.UpdateApiError,
      },
      options,
    );
  }
}

export namespace Apis {
  export type CreateApiRequest = {
    body?: V2ApisRequest;
  };

  export class CreateApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApiError> = [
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

  export type DeleteApiRequest = {
    /** The API identifier. */
    apiId: string;
  };

  export class DeleteApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiError> = [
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

  export type GetApiRequest = {
    /** The API identifier. */
    apiId: string;
  };

  export class GetApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiError> = [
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

  export type GetApisRequest = {
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class GetApisError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApisError> = [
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

  export type ImportApiRequest = {
    /**
     * Specifies how to interpret the base path of the API during import. Valid values are ignore,
     * prepend, and split. The default value is ignore. To learn more, see Set the OpenAPI basePath
     * Property. Supported only for HTTP APIs.
     */
    basepath?: string;
    /**
     * Specifies whether to rollback the API creation when a warning is encountered. By default, API
     * creation continues if a warning is encountered.
     */
    failOnWarnings?: boolean;
    body?: V2ApisRequestWithBody;
  };

  export class ImportApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportApiError> = [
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

  export type ReimportApiRequest = {
    /** The API identifier. */
    apiId: string;
    /**
     * Specifies how to interpret the base path of the API during import. Valid values are ignore,
     * prepend, and split. The default value is ignore. To learn more, see Set the OpenAPI basePath
     * Property. Supported only for HTTP APIs.
     */
    basepath?: string;
    /**
     * Specifies whether to rollback the API creation when a warning is encountered. By default, API
     * creation continues if a warning is encountered.
     */
    failOnWarnings?: boolean;
    body?: V2ApisRequestWithBody;
  };

  export class ReimportApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReimportApiError> = [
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

  export type UpdateApiRequest = {
    /** The API identifier. */
    apiId: string;
    body?: V2ApisRequestUpdateApi;
  };

  export class UpdateApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApiError> = [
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
