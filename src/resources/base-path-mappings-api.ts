import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { basePathMappingSchema, type BasePathMapping } from "../models/base-path-mapping.js";
import { basePathMappingsSchema, type BasePathMappings } from "../models/base-path-mappings.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  domainnamesBasepathmappingsRequestUpdateBasePathMappingSchema,
  type DomainnamesBasepathmappingsRequestUpdateBasePathMapping,
} from "../models/domainnames-basepathmappings-request-update-base-path-mapping.js";
import {
  domainnamesBasepathmappingsRequestSchema,
  type DomainnamesBasepathmappingsRequest,
} from "../models/domainnames-basepathmappings-request.js";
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

export class BasePathMappingsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Base Path Mapping
   *
   * @remarks
   * Creates a new BasePathMapping resource.
   *
   * @returns Success
   *
   * @throws {@link BasePathMappingsApi.CreateBasePathMappingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBasePathMapping(
    request: BasePathMappingsApi.CreateBasePathMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<BasePathMapping, BasePathMappingsApi.CreateBasePathMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/domainnames/{domainName}/basepathmappings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainnamesBasepathmappingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: basePathMappingSchema },
        errorFactory: BasePathMappingsApi.CreateBasePathMappingError,
      },
      options,
    );
  }

  /**
   * Delete Base Path Mapping
   *
   * @remarks
   * Deletes the BasePathMapping resource.
   *
   * @returns Success
   *
   * @throws {@link BasePathMappingsApi.DeleteBasePathMappingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBasePathMapping(
    request: BasePathMappingsApi.DeleteBasePathMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<string, BasePathMappingsApi.DeleteBasePathMappingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/domainnames/{domainName}/basepathmappings/{basePath}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainName", value: request.domainName, schema: s.string() },
          { name: "basePath", value: request.basePath, schema: s.string() },
        ],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: BasePathMappingsApi.DeleteBasePathMappingError,
      },
      options,
    );
  }

  /**
   * Get Base Path Mapping
   *
   * @remarks
   * Describe a BasePathMapping resource.
   *
   * @returns Success
   *
   * @throws {@link BasePathMappingsApi.GetBasePathMappingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBasePathMapping(
    request: BasePathMappingsApi.GetBasePathMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<BasePathMapping, BasePathMappingsApi.GetBasePathMappingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainnames/{domainName}/basepathmappings/{basePath}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainName", value: request.domainName, schema: s.string() },
          { name: "basePath", value: request.basePath, schema: s.string() },
        ],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: basePathMappingSchema },
        errorFactory: BasePathMappingsApi.GetBasePathMappingError,
      },
      options,
    );
  }

  /**
   * Get Base Path Mappings
   *
   * @remarks
   * Represents a collection of BasePathMapping resources.
   *
   * @returns Success
   *
   * @throws {@link BasePathMappingsApi.GetBasePathMappingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBasePathMappings(
    request: BasePathMappingsApi.GetBasePathMappingsRequest,
    options?: RequestOptions,
  ): ApiPromise<BasePathMappings, BasePathMappingsApi.GetBasePathMappingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainnames/{domainName}/basepathmappings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) },
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: basePathMappingsSchema },
        errorFactory: BasePathMappingsApi.GetBasePathMappingsError,
      },
      options,
    );
  }

  /**
   * Update Base Path Mapping
   *
   * @remarks
   * Changes information about the BasePathMapping resource.
   *
   * @returns Success
   *
   * @throws {@link BasePathMappingsApi.UpdateBasePathMappingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBasePathMapping(
    request: BasePathMappingsApi.UpdateBasePathMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<BasePathMapping, BasePathMappingsApi.UpdateBasePathMappingError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/domainnames/{domainName}/basepathmappings/{basePath}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainName", value: request.domainName, schema: s.string() },
          { name: "basePath", value: request.basePath, schema: s.string() },
        ],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainnamesBasepathmappingsRequestUpdateBasePathMappingSchema)),
        },
      },
      {
        success: { kind: "json", schema: basePathMappingSchema },
        errorFactory: BasePathMappingsApi.UpdateBasePathMappingError,
      },
      options,
    );
  }
}

export namespace BasePathMappingsApi {
  export type CreateBasePathMappingRequest = {
    /** The domain name of the BasePathMapping resource to create. */
    domainName: string;
    /** The identifier for the domain name resource. Required for private custom domain names. */
    domainNameId?: string;
    body?: DomainnamesBasepathmappingsRequest;
  };

  export class CreateBasePathMappingError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBasePathMappingError> = [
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

  export type DeleteBasePathMappingRequest = {
    /** The domain name of the BasePathMapping resource to delete. */
    domainName: string;
    /**
     * The base path name of the BasePathMapping resource to delete. To specify an empty base path,
     * set this parameter to '(none)'.
     */
    basePath: string;
    /**
     * The identifier for the domain name resource. Supported only for private custom domain names.
     */
    domainNameId?: string;
  };

  export class DeleteBasePathMappingError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBasePathMappingError> = [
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

  export type GetBasePathMappingRequest = {
    /** The domain name of the BasePathMapping resource to be described. */
    domainName: string;
    /**
     * The base path name that callers of the API must provide as part of the URL after the domain
     * name. This value must be unique for all of the mappings across a single API. Specify '(none)'
     * if you do not want callers to specify any base path name after the domain name.
     */
    basePath: string;
    /**
     * The identifier for the domain name resource. Supported only for private custom domain names.
     */
    domainNameId?: string;
  };

  export class GetBasePathMappingError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBasePathMappingError> = [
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

  export type GetBasePathMappingsRequest = {
    /** The domain name of a BasePathMapping resource. */
    domainName: string;
    /**
     * The identifier for the domain name resource. Supported only for private custom domain names.
     */
    domainNameId?: string;
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
  };

  export class GetBasePathMappingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBasePathMappingsError> = [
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

  export type UpdateBasePathMappingRequest = {
    /** The domain name of the BasePathMapping resource to change. */
    domainName: string;
    /**
     * The base path of the BasePathMapping resource to change. To specify an empty base path, set
     * this parameter to '(none)'.
     */
    basePath: string;
    /**
     * The identifier for the domain name resource. Supported only for private custom domain names.
     */
    domainNameId?: string;
    body?: DomainnamesBasepathmappingsRequestUpdateBasePathMapping;
  };

  export class UpdateBasePathMappingError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBasePathMappingError> = [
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
