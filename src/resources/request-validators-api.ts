import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { requestValidatorSchema, type RequestValidator } from "../models/request-validator.js";
import { requestValidatorsSchema, type RequestValidators } from "../models/request-validators.js";
import {
  restapisRequestvalidatorsRequestUpdateRequestValidatorSchema,
  type RestapisRequestvalidatorsRequestUpdateRequestValidator,
} from "../models/restapis-requestvalidators-request-update-request-validator.js";
import {
  restapisRequestvalidatorsRequestSchema,
  type RestapisRequestvalidatorsRequest,
} from "../models/restapis-requestvalidators-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class RequestValidatorsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Request Validator
   *
   * @remarks
   * Creates a RequestValidator of a given RestApi.
   *
   * @returns Success
   *
   * @throws {@link RequestValidatorsApi.CreateRequestValidatorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRequestValidator(
    request: RequestValidatorsApi.CreateRequestValidatorRequest,
    options?: RequestOptions,
  ): ApiPromise<RequestValidator, RequestValidatorsApi.CreateRequestValidatorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/requestvalidators"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisRequestvalidatorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: requestValidatorSchema },
        errorFactory: RequestValidatorsApi.CreateRequestValidatorError,
      },
      options,
    );
  }

  /**
   * Delete Request Validator
   *
   * @remarks
   * Deletes a RequestValidator of a given RestApi.
   *
   * @returns Success
   *
   * @throws {@link RequestValidatorsApi.DeleteRequestValidatorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRequestValidator(
    request: RequestValidatorsApi.DeleteRequestValidatorRequest,
    options?: RequestOptions,
  ): ApiPromise<string, RequestValidatorsApi.DeleteRequestValidatorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/requestvalidators/{requestValidatorId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "requestValidatorId", value: request.requestValidatorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: RequestValidatorsApi.DeleteRequestValidatorError,
      },
      options,
    );
  }

  /**
   * Get Request Validator
   *
   * @remarks
   * Gets a RequestValidator of a given RestApi.
   *
   * @returns Success
   *
   * @throws {@link RequestValidatorsApi.GetRequestValidatorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRequestValidator(
    request: RequestValidatorsApi.GetRequestValidatorRequest,
    options?: RequestOptions,
  ): ApiPromise<RequestValidator, RequestValidatorsApi.GetRequestValidatorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/requestvalidators/{requestValidatorId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "requestValidatorId", value: request.requestValidatorId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: requestValidatorSchema },
        errorFactory: RequestValidatorsApi.GetRequestValidatorError,
      },
      options,
    );
  }

  /**
   * Get Request Validators
   *
   * @remarks
   * Gets the RequestValidators collection of a given RestApi.
   *
   * @returns Success
   *
   * @throws {@link RequestValidatorsApi.GetRequestValidatorsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRequestValidators(
    request: RequestValidatorsApi.GetRequestValidatorsRequest,
    options?: RequestOptions,
  ): ApiPromise<RequestValidators, RequestValidatorsApi.GetRequestValidatorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/requestvalidators"),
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
        success: { kind: "json", schema: requestValidatorsSchema },
        errorFactory: RequestValidatorsApi.GetRequestValidatorsError,
      },
      options,
    );
  }

  /**
   * Update Request Validator
   *
   * @remarks
   * Updates a RequestValidator of a given RestApi.
   *
   * @returns Success
   *
   * @throws {@link RequestValidatorsApi.UpdateRequestValidatorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRequestValidator(
    request: RequestValidatorsApi.UpdateRequestValidatorRequest,
    options?: RequestOptions,
  ): ApiPromise<RequestValidator, RequestValidatorsApi.UpdateRequestValidatorError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/requestvalidators/{requestValidatorId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "requestValidatorId", value: request.requestValidatorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisRequestvalidatorsRequestUpdateRequestValidatorSchema)),
        },
      },
      {
        success: { kind: "json", schema: requestValidatorSchema },
        errorFactory: RequestValidatorsApi.UpdateRequestValidatorError,
      },
      options,
    );
  }
}

export namespace RequestValidatorsApi {
  export type CreateRequestValidatorRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    body?: RestapisRequestvalidatorsRequest;
  };

  export class CreateRequestValidatorError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRequestValidatorError> = [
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

  export type DeleteRequestValidatorRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the RequestValidator to be deleted. */
    requestValidatorId: string;
  };

  export class DeleteRequestValidatorError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRequestValidatorError> = [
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

  export type GetRequestValidatorRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the RequestValidator to be retrieved. */
    requestValidatorId: string;
  };

  export class GetRequestValidatorError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRequestValidatorError> = [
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

  export type GetRequestValidatorsRequest = {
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

  export class GetRequestValidatorsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRequestValidatorsError> = [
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

  export type UpdateRequestValidatorRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of RequestValidator to be updated. */
    requestValidatorId: string;
    body?: RestapisRequestvalidatorsRequestUpdateRequestValidator;
  };

  export class UpdateRequestValidatorError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRequestValidatorError> = [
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
