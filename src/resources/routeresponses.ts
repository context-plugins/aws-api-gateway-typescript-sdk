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
  createRouteResponseResponseSchema,
  type CreateRouteResponseResponse,
} from "../models/create-route-response-response.js";
import {
  getRouteResponseResponseSchema,
  type GetRouteResponseResponse,
} from "../models/get-route-response-response.js";
import {
  getRouteResponsesResponseSchema,
  type GetRouteResponsesResponse,
} from "../models/get-route-responses-response.js";
import {
  updateRouteResponseResponseSchema,
  type UpdateRouteResponseResponse,
} from "../models/update-route-response-response.js";
import {
  v2ApisRoutesRouteresponsesRequestSchema,
  type V2ApisRoutesRouteresponsesRequest,
} from "../models/v2-apis-routes-routeresponses-request.js";
import {
  v2ApisRoutesRouteresponsesRouteResponseIdRequestSchema,
  type V2ApisRoutesRouteresponsesRouteResponseIdRequest,
} from "../models/v2-apis-routes-routeresponses-route-response-id-request.js";
import type { Servers } from "../servers.js";

export class Routeresponses {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Route Response
   *
   * @remarks
   * Creates a RouteResponse for a Route.
   *
   * @returns Success
   *
   * @throws {@link Routeresponses.CreateRouteResponseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRouteResponse(
    request: Routeresponses.CreateRouteResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRouteResponseResponse, Routeresponses.CreateRouteResponseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/routes/{RouteId}/routeresponses"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "RouteId", value: request.routeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisRoutesRouteresponsesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRouteResponseResponseSchema },
        errorFactory: Routeresponses.CreateRouteResponseError,
      },
      options,
    );
  }

  /**
   * Delete Route Response
   *
   * @remarks
   * Deletes a RouteResponse.
   *
   * @returns Success
   *
   * @throws {@link Routeresponses.DeleteRouteResponseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRouteResponse(
    request: Routeresponses.DeleteRouteResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Routeresponses.DeleteRouteResponseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/routes/{RouteId}/routeresponses/{RouteResponseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "RouteId", value: request.routeId, schema: s.string() },
          { name: "RouteResponseId", value: request.routeResponseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Routeresponses.DeleteRouteResponseError,
      },
      options,
    );
  }

  /**
   * Get Route Response
   *
   * @remarks
   * Gets a RouteResponse.
   *
   * @returns Success
   *
   * @throws {@link Routeresponses.GetRouteResponseError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRouteResponse(
    request: Routeresponses.GetRouteResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRouteResponseResponse, Routeresponses.GetRouteResponseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/routes/{RouteId}/routeresponses/{RouteResponseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "RouteId", value: request.routeId, schema: s.string() },
          { name: "RouteResponseId", value: request.routeResponseId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRouteResponseResponseSchema },
        errorFactory: Routeresponses.GetRouteResponseError,
      },
      options,
    );
  }

  /**
   * Get Route Responses
   *
   * @remarks
   * Gets the RouteResponses for a Route.
   *
   * @returns Success
   *
   * @throws {@link Routeresponses.GetRouteResponsesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRouteResponses(
    request: Routeresponses.GetRouteResponsesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRouteResponsesResponse, Routeresponses.GetRouteResponsesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/routes/{RouteId}/routeresponses"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "RouteId", value: request.routeId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRouteResponsesResponseSchema },
        errorFactory: Routeresponses.GetRouteResponsesError,
      },
      options,
    );
  }

  /**
   * Update Route Response
   *
   * @remarks
   * Updates a RouteResponse.
   *
   * @returns Success
   *
   * @throws {@link Routeresponses.UpdateRouteResponseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRouteResponse(
    request: Routeresponses.UpdateRouteResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRouteResponseResponse, Routeresponses.UpdateRouteResponseError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/routes/{RouteId}/routeresponses/{RouteResponseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "RouteId", value: request.routeId, schema: s.string() },
          { name: "RouteResponseId", value: request.routeResponseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisRoutesRouteresponsesRouteResponseIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRouteResponseResponseSchema },
        errorFactory: Routeresponses.UpdateRouteResponseError,
      },
      options,
    );
  }
}

export namespace Routeresponses {
  export type CreateRouteResponseRequest = {
    /** The API identifier. */
    apiId: string;
    /** The route ID. */
    routeId: string;
    body?: V2ApisRoutesRouteresponsesRequest;
  };

  export class CreateRouteResponseError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRouteResponseError> = [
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

  export type DeleteRouteResponseRequest = {
    /** The API identifier. */
    apiId: string;
    /** The route ID. */
    routeId: string;
    /** The route response ID. */
    routeResponseId: string;
  };

  export class DeleteRouteResponseError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRouteResponseError> = [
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

  export type GetRouteResponseRequest = {
    /** The API identifier. */
    apiId: string;
    /** The route ID. */
    routeId: string;
    /** The route response ID. */
    routeResponseId: string;
  };

  export class GetRouteResponseError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouteResponseError> = [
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

  export type GetRouteResponsesRequest = {
    /** The API identifier. */
    apiId: string;
    /** The route ID. */
    routeId: string;
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class GetRouteResponsesError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouteResponsesError> = [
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

  export type UpdateRouteResponseRequest = {
    /** The API identifier. */
    apiId: string;
    /** The route ID. */
    routeId: string;
    /** The route response ID. */
    routeResponseId: string;
    body?: V2ApisRoutesRouteresponsesRouteResponseIdRequest;
  };

  export class UpdateRouteResponseError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRouteResponseError> = [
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
