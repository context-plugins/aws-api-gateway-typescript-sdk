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
import { methodResponseSchema, type MethodResponse } from "../models/method-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restapisResourcesMethodsHttpMethodResponsesStatusCodeRequestUpdateMethodResponseSchema,
  type RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequestUpdateMethodResponse,
} from "../models/restapis-resources-methods-http-method-responses-status-code-request-update-method-response.js";
import {
  restapisResourcesMethodsHttpMethodResponsesStatusCodeRequestSchema,
  type RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequest,
} from "../models/restapis-resources-methods-http-method-responses-status-code-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Responses {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Method Response
   *
   * @remarks
   * Deletes an existing MethodResponse resource.
   *
   * @returns Success
   *
   * @throws {@link Responses.DeleteMethodResponseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMethodResponse(
    request: Responses.DeleteMethodResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Responses.DeleteMethodResponseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/responses/{statusCode}",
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
        errorFactory: Responses.DeleteMethodResponseError,
      },
      options,
    );
  }

  /**
   * Get Method Response
   *
   * @remarks
   * Describes a MethodResponse resource.
   *
   * @returns Success
   *
   * @throws {@link Responses.GetMethodResponseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMethodResponse(
    request: Responses.GetMethodResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<MethodResponse, Responses.GetMethodResponseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/responses/{statusCode}",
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
        success: { kind: "json", schema: methodResponseSchema },
        errorFactory: Responses.GetMethodResponseError,
      },
      options,
    );
  }

  /**
   * Put Method Response
   *
   * @remarks
   * Adds a MethodResponse to an existing Method resource.
   *
   * @returns Success
   *
   * @throws {@link Responses.PutMethodResponseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putMethodResponse(
    request: Responses.PutMethodResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<MethodResponse, Responses.PutMethodResponseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/responses/{statusCode}",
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
            s.lazy(() => restapisResourcesMethodsHttpMethodResponsesStatusCodeRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: methodResponseSchema },
        errorFactory: Responses.PutMethodResponseError,
      },
      options,
    );
  }

  /**
   * Update Method Response
   *
   * @remarks
   * Updates an existing MethodResponse resource.
   *
   * @returns Success
   *
   * @throws {@link Responses.UpdateMethodResponseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMethodResponse(
    request: Responses.UpdateMethodResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<MethodResponse, Responses.UpdateMethodResponseError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/responses/{statusCode}",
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
              restapisResourcesMethodsHttpMethodResponsesStatusCodeRequestUpdateMethodResponseSchema,
            ),
          ),
        },
      },
      {
        success: { kind: "json", schema: methodResponseSchema },
        errorFactory: Responses.UpdateMethodResponseError,
      },
      options,
    );
  }
}

export namespace Responses {
  export type DeleteMethodResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The Resource identifier for the MethodResponse resource. */
    resourceId: string;
    /** The HTTP verb of the Method resource. */
    httpMethod: string;
    /** The status code identifier for the MethodResponse resource. */
    statusCode: string;
  };

  export class DeleteMethodResponseError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMethodResponseError> = [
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

  export type GetMethodResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The Resource identifier for the MethodResponse resource. */
    resourceId: string;
    /** The HTTP verb of the Method resource. */
    httpMethod: string;
    /** The status code for the MethodResponse resource. */
    statusCode: string;
  };

  export class GetMethodResponseError extends ApiError {
    declare readonly payload:
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMethodResponseError> = [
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

  export type PutMethodResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The Resource identifier for the Method resource. */
    resourceId: string;
    /** The HTTP verb of the Method resource. */
    httpMethod: string;
    /** The method response's status code. */
    statusCode: string;
    body?: RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequest;
  };

  export class PutMethodResponseError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutMethodResponseError> = [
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

  export type UpdateMethodResponseRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The Resource identifier for the MethodResponse resource. */
    resourceId: string;
    /** The HTTP verb of the Method resource. */
    httpMethod: string;
    /** The status code for the MethodResponse resource. */
    statusCode: string;
    body?: RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequestUpdateMethodResponse;
  };

  export class UpdateMethodResponseError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMethodResponseError> = [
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
