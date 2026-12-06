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
import { resourceSchema, type Resource } from "../models/resource.js";
import { resourcesSchema, type Resources } from "../models/resources.js";
import {
  restapisResourcesRequestUpdateResourceSchema,
  type RestapisResourcesRequestUpdateResource,
} from "../models/restapis-resources-request-update-resource.js";
import {
  restapisResourcesRequestSchema,
  type RestapisResourcesRequest,
} from "../models/restapis-resources-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class ResourcesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Resource
   *
   * @remarks
   * Creates a Resource resource.
   *
   * @returns Success
   *
   * @throws {@link ResourcesApi.CreateResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createResource(
    request: ResourcesApi.CreateResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Resource, ResourcesApi.CreateResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/resources/{parentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "parentId", value: request.parentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisResourcesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: resourceSchema },
        errorFactory: ResourcesApi.CreateResourceError,
      },
      options,
    );
  }

  /**
   * Delete Resource
   *
   * @remarks
   * Deletes a Resource resource.
   *
   * @returns Success
   *
   * @throws {@link ResourcesApi.DeleteResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResource(
    request: ResourcesApi.DeleteResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ResourcesApi.DeleteResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/resources/{resourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ResourcesApi.DeleteResourceError,
      },
      options,
    );
  }

  /**
   * Get Resource
   *
   * @remarks
   * Lists information about a resource.
   *
   * @returns Success
   *
   * @throws {@link ResourcesApi.GetResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResource(
    request: ResourcesApi.GetResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Resource, ResourcesApi.GetResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/resources/{resourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [{ name: "embed", value: request.embed, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: resourceSchema },
        errorFactory: ResourcesApi.GetResourceError,
      },
      options,
    );
  }

  /**
   * Get Resources
   *
   * @remarks
   * Lists information about a collection of Resource resources.
   *
   * @returns Success
   *
   * @throws {@link ResourcesApi.GetResourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResources(
    request: ResourcesApi.GetResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<Resources, ResourcesApi.GetResourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/resources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "embed", value: request.embed, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: resourcesSchema },
        errorFactory: ResourcesApi.GetResourcesError,
      },
      options,
    );
  }

  /**
   * Update Resource
   *
   * @remarks
   * Changes information about a Resource resource.
   *
   * @returns Success
   *
   * @throws {@link ResourcesApi.UpdateResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateResource(
    request: ResourcesApi.UpdateResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Resource, ResourcesApi.UpdateResourceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/resources/{resourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisResourcesRequestUpdateResourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: resourceSchema },
        errorFactory: ResourcesApi.UpdateResourceError,
      },
      options,
    );
  }
}

export namespace ResourcesApi {
  export type CreateResourceRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The parent resource's identifier. */
    parentId: string;
    body?: RestapisResourcesRequest;
  };

  export class CreateResourceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateResourceError> = [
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

  export type DeleteResourceRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the Resource resource. */
    resourceId: string;
  };

  export class DeleteResourceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourceError> = [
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

  export type GetResourceRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier for the Resource resource. */
    resourceId: string;
    /**
     * A query parameter to retrieve the specified resources embedded in the returned Resource
     * representation in the response. This embed parameter value is a list of comma-separated
     * strings. Currently, the request supports only retrieval of the embedded Method resources this
     * way. The query parameter value must be a single-valued list and contain the "methods" string.
     * For example, GET /restapis/{restapi_id}/resources/{resource_id}?embed=methods.
     */
    embed?: string[];
  };

  export class GetResourceError extends ApiError {
    declare readonly payload:
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceError> = [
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

  export type GetResourcesRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
    /**
     * A query parameter used to retrieve the specified resources embedded in the returned Resources
     * resource in the response. This embed parameter value is a list of comma-separated strings.
     * Currently, the request supports only retrieval of the embedded Method resources this way. The
     * query parameter value must be a single-valued list and contain the "methods" string. For
     * example, GET /restapis/{restapi_id}/resources?embed=methods.
     */
    embed?: string[];
  };

  export class GetResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcesError> = [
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

  export type UpdateResourceRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the Resource resource. */
    resourceId: string;
    body?: RestapisResourcesRequestUpdateResource;
  };

  export class UpdateResourceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateResourceError> = [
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
}
