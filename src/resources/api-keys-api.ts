import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { apiKeyIdsSchema, type ApiKeyIds } from "../models/api-key-ids.js";
import { apiKeySchema, type ApiKey } from "../models/api-key.js";
import { apiKeysSchema, type ApiKeys } from "../models/api-keys.js";
import {
  apikeysRequestUpdateApiKeySchema,
  type ApikeysRequestUpdateApiKey,
} from "../models/apikeys-request-update-api-key.js";
import { apikeysRequestSchema, type ApikeysRequest } from "../models/apikeys-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { formatSchema, type Format } from "../models/format.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class ApiKeysApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Api Key
   *
   * @remarks
   * Create an ApiKey resource.
   *
   * @returns Success
   *
   * @throws {@link ApiKeysApi.CreateApiKeyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApiKey(
    request: ApiKeysApi.CreateApiKeyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiKey, ApiKeysApi.CreateApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apikeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => apikeysRequestSchema)) },
      },
      {
        success: { kind: "json", schema: apiKeySchema },
        errorFactory: ApiKeysApi.CreateApiKeyError,
      },
      options,
    );
  }

  /**
   * Delete Api Key
   *
   * @remarks
   * Deletes the ApiKey resource.
   *
   * @returns Success
   *
   * @throws {@link ApiKeysApi.DeleteApiKeyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApiKey(
    request: ApiKeysApi.DeleteApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ApiKeysApi.DeleteApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/apikeys/{apiKey}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "apiKey", value: request.apiKey, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ApiKeysApi.DeleteApiKeyError,
      },
      options,
    );
  }

  /**
   * Get Api Key
   *
   * @remarks
   * Gets information about the current ApiKey resource.
   *
   * @returns Success
   *
   * @throws {@link ApiKeysApi.GetApiKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiKey(
    request: ApiKeysApi.GetApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiKey, ApiKeysApi.GetApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apikeys/{apiKey}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "apiKey", value: request.apiKey, schema: s.string() }],
        query: [{ name: "includeValue", value: request.includeValue, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiKeySchema },
        errorFactory: ApiKeysApi.GetApiKeyError,
      },
      options,
    );
  }

  /**
   * Get Api Keys
   *
   * @remarks
   * Gets information about the current ApiKeys resource.
   *
   * @returns Success
   *
   * @throws {@link ApiKeysApi.GetApiKeysError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiKeys(
    request: ApiKeysApi.GetApiKeysRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiKeys, ApiKeysApi.GetApiKeysError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apikeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "customerId", value: request.customerId, schema: s.optional(s.string()) },
          { name: "includeValues", value: request.includeValues, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiKeysSchema },
        errorFactory: ApiKeysApi.GetApiKeysError,
      },
      options,
    );
  }

  /**
   * Import Api Keys
   *
   * @remarks
   * Import API keys from an external source, such as a CSV-formatted file.
   *
   * @returns Success
   *
   * @throws {@link ApiKeysApi.ImportApiKeysError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importApiKeys(
    request: ApiKeysApi.ImportApiKeysRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiKeyIds, ApiKeysApi.ImportApiKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apikeys?mode=import"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "format", value: request.format, schema: formatSchema },
          { name: "failonwarnings", value: request.failonwarnings, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: apiKeyIdsSchema },
        errorFactory: ApiKeysApi.ImportApiKeysError,
      },
      options,
    );
  }

  /**
   * Update Api Key
   *
   * @remarks
   * Changes information about an ApiKey resource.
   *
   * @returns Success
   *
   * @throws {@link ApiKeysApi.UpdateApiKeyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApiKey(
    request: ApiKeysApi.UpdateApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiKey, ApiKeysApi.UpdateApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/apikeys/{apiKey}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "apiKey", value: request.apiKey, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apikeysRequestUpdateApiKeySchema)),
        },
      },
      {
        success: { kind: "json", schema: apiKeySchema },
        errorFactory: ApiKeysApi.UpdateApiKeyError,
      },
      options,
    );
  }
}

export namespace ApiKeysApi {
  export type CreateApiKeyRequest = {
    body?: ApikeysRequest;
  };

  export class CreateApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApiKeyError> = [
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

  export type DeleteApiKeyRequest = {
    /** The identifier of the ApiKey resource to be deleted. */
    apiKey: string;
  };

  export class DeleteApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiKeyError> = [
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

  export type GetApiKeyRequest = {
    /** The identifier of the ApiKey resource. */
    apiKey: string;
    /**
     * A boolean flag to specify whether (true) or not (false) the result contains the key value.
     */
    includeValue?: boolean;
  };

  export class GetApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiKeyError> = [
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

  export type GetApiKeysRequest = {
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
    /** The name of queried API keys. */
    name?: string;
    /**
     * The identifier of a customer in Amazon Web Services Marketplace or an external system, such
     * as a developer portal.
     */
    customerId?: string;
    /** A boolean flag to specify whether (true) or not (false) the result contains key values. */
    includeValues?: boolean;
  };

  export class GetApiKeysError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiKeysError> = [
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

  export type ImportApiKeysRequest = {
    /**
     * A query parameter to specify the input format to imported API keys. Currently, only the csv
     * format is supported.
     */
    format: Format;
    /**
     * A query parameter to indicate whether to rollback ApiKey importation (true) or not (false)
     * when error is encountered.
     */
    failonwarnings?: boolean;
    body?: string;
  };

  export class ImportApiKeysError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportApiKeysError> = [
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

  export type UpdateApiKeyRequest = {
    /** The identifier of the ApiKey resource to be updated. */
    apiKey: string;
    body?: ApikeysRequestUpdateApiKey;
  };

  export class UpdateApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApiKeyError> = [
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
}
