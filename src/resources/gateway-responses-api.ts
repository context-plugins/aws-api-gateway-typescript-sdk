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
import { gatewayResponseSchema, type GatewayResponse } from "../models/gateway-response.js";
import { gatewayResponsesSchema, type GatewayResponses } from "../models/gateway-responses.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  responseTypeVariantUcpdqjSchema,
  type ResponseTypeVariantUcpdqj,
} from "../models/response-type-variant-ucpdqj.js";
import {
  restapisGatewayresponsesRequestUpdateGatewayResponseSchema,
  type RestapisGatewayresponsesRequestUpdateGatewayResponse,
} from "../models/restapis-gatewayresponses-request-update-gateway-response.js";
import {
  restapisGatewayresponsesRequestSchema,
  type RestapisGatewayresponsesRequest,
} from "../models/restapis-gatewayresponses-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class GatewayResponsesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Gateway Response
   *
   * @remarks
   * Clears any customization of a GatewayResponse of a specified response type on the given RestApi
   * and resets it with the default settings.
   *
   * @returns Success
   *
   * @throws {@link GatewayResponsesApi.DeleteGatewayResponseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGatewayResponse(
    request: GatewayResponsesApi.DeleteGatewayResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<string, GatewayResponsesApi.DeleteGatewayResponseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/gatewayresponses/{responseType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "responseType", value: request.responseType, schema: responseTypeVariantUcpdqjSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: GatewayResponsesApi.DeleteGatewayResponseError,
      },
      options,
    );
  }

  /**
   * Get Gateway Response
   *
   * @remarks
   * Gets a GatewayResponse of a specified response type on the given RestApi.
   *
   * @returns Success
   *
   * @throws {@link GatewayResponsesApi.GetGatewayResponseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGatewayResponse(
    request: GatewayResponsesApi.GetGatewayResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<GatewayResponse, GatewayResponsesApi.GetGatewayResponseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/gatewayresponses/{responseType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "responseType", value: request.responseType, schema: responseTypeVariantUcpdqjSchema },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: gatewayResponseSchema },
        errorFactory: GatewayResponsesApi.GetGatewayResponseError,
      },
      options,
    );
  }

  /**
   * Get Gateway Responses
   *
   * @remarks
   * Gets the GatewayResponses collection on the given RestApi. If an API developer has not added
   * any definitions for gateway responses, the result will be the API Gateway-generated default
   * GatewayResponses collection for the supported response types.
   *
   * @returns Success
   *
   * @throws {@link GatewayResponsesApi.GetGatewayResponsesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGatewayResponses(
    request: GatewayResponsesApi.GetGatewayResponsesRequest,
    options?: RequestOptions,
  ): ApiPromise<GatewayResponses, GatewayResponsesApi.GetGatewayResponsesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/gatewayresponses"),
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
        success: { kind: "json", schema: gatewayResponsesSchema },
        errorFactory: GatewayResponsesApi.GetGatewayResponsesError,
      },
      options,
    );
  }

  /**
   * Put Gateway Response
   *
   * @remarks
   * Creates a customization of a GatewayResponse of a specified response type and status code on
   * the given RestApi.
   *
   * @returns Success
   *
   * @throws {@link GatewayResponsesApi.PutGatewayResponseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putGatewayResponse(
    request: GatewayResponsesApi.PutGatewayResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<GatewayResponse, GatewayResponsesApi.PutGatewayResponseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/gatewayresponses/{responseType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "responseType", value: request.responseType, schema: responseTypeVariantUcpdqjSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisGatewayresponsesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: gatewayResponseSchema },
        errorFactory: GatewayResponsesApi.PutGatewayResponseError,
      },
      options,
    );
  }

  /**
   * Update Gateway Response
   *
   * @remarks
   * Updates a GatewayResponse of a specified response type on the given RestApi.
   *
   * @returns Success
   *
   * @throws {@link GatewayResponsesApi.UpdateGatewayResponseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGatewayResponse(
    request: GatewayResponsesApi.UpdateGatewayResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<GatewayResponse, GatewayResponsesApi.UpdateGatewayResponseError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/gatewayresponses/{responseType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "responseType", value: request.responseType, schema: responseTypeVariantUcpdqjSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisGatewayresponsesRequestUpdateGatewayResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: gatewayResponseSchema },
        errorFactory: GatewayResponsesApi.UpdateGatewayResponseError,
      },
      options,
    );
  }
}

export namespace GatewayResponsesApi {
  export type DeleteGatewayResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The response type of the associated GatewayResponse. */
    responseType: ResponseTypeVariantUcpdqj;
  };

  export class DeleteGatewayResponseError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGatewayResponseError> = [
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

  export type GetGatewayResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The response type of the associated GatewayResponse. */
    responseType: ResponseTypeVariantUcpdqj;
  };

  export class GetGatewayResponseError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGatewayResponseError> = [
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

  export type GetGatewayResponsesRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /**
     * The current pagination position in the paged result set. The GatewayResponse collection does
     * not support pagination and the position does not apply here.
     */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500. The GatewayResponses collection does not support pagination and the limit does
     * not apply here.
     */
    limit?: number;
  };

  export class GetGatewayResponsesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGatewayResponsesError> = [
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

  export type PutGatewayResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The response type of the associated GatewayResponse */
    responseType: ResponseTypeVariantUcpdqj;
    body?: RestapisGatewayresponsesRequest;
  };

  export class PutGatewayResponseError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutGatewayResponseError> = [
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

  export type UpdateGatewayResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The response type of the associated GatewayResponse. */
    responseType: ResponseTypeVariantUcpdqj;
    body?: RestapisGatewayresponsesRequestUpdateGatewayResponse;
  };

  export class UpdateGatewayResponseError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGatewayResponseError> = [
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
