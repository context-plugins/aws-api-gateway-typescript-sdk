import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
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
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createDomainNameResponseSchema,
  type CreateDomainNameResponse,
} from "../models/create-domain-name-response.js";
import { domainNameSchema, type DomainName } from "../models/domain-name.js";
import { domainNamesSchema, type DomainNames } from "../models/domain-names.js";
import {
  domainnamesRequestUpdateDomainNameSchema,
  type DomainnamesRequestUpdateDomainName,
} from "../models/domainnames-request-update-domain-name.js";
import { domainnamesRequestSchema, type DomainnamesRequest } from "../models/domainnames-request.js";
import {
  getDomainNameResponseSchema,
  type GetDomainNameResponse,
} from "../models/get-domain-name-response.js";
import {
  getDomainNamesResponseSchema,
  type GetDomainNamesResponse,
} from "../models/get-domain-names-response.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { resourceOwnerSchema, type ResourceOwner } from "../models/resource-owner.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateDomainNameResponseSchema,
  type UpdateDomainNameResponse,
} from "../models/update-domain-name-response.js";
import {
  v2DomainnamesRequestUpdateDomainNameSchema,
  type V2DomainnamesRequestUpdateDomainName,
} from "../models/v2-domainnames-request-update-domain-name.js";
import { v2DomainnamesRequestSchema, type V2DomainnamesRequest } from "../models/v2-domainnames-request.js";
import type { Servers } from "../servers.js";

export class DomainNamesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain Name
   *
   * @remarks
   * Creates a new domain name.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.CreateDomainNameError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainName(
    request: DomainNamesApi.CreateDomainNameRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DomainName, DomainNamesApi.CreateDomainNameError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/domainnames"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainnamesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: domainNameSchema },
        errorFactory: DomainNamesApi.CreateDomainNameError,
      },
      options,
    );
  }

  /**
   * Create Domain Name
   *
   * @remarks
   * Creates a domain name.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.CreateDomainName1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainName1(
    request: DomainNamesApi.CreateDomainName1Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDomainNameResponse, DomainNamesApi.CreateDomainName1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domainnames"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainnamesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDomainNameResponseSchema },
        errorFactory: DomainNamesApi.CreateDomainName1Error,
      },
      options,
    );
  }

  /**
   * Delete Domain Name
   *
   * @remarks
   * Deletes the DomainName resource.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.DeleteDomainNameError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainName(
    request: DomainNamesApi.DeleteDomainNameRequest,
    options?: RequestOptions,
  ): ApiPromise<string, DomainNamesApi.DeleteDomainNameError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/domainnames/{domainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: DomainNamesApi.DeleteDomainNameError,
      },
      options,
    );
  }

  /**
   * Delete Domain Name
   *
   * @remarks
   * Deletes a domain name.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainNameAmazonApiGatewayDomainNamesApi(
    request: DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<string, DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError,
      },
      options,
    );
  }

  /**
   * Get Domain Name
   *
   * @remarks
   * Represents a domain name that is contained in a simpler, more intuitive URL that can be called.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.GetDomainNameError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainName(
    request: DomainNamesApi.GetDomainNameRequest,
    options?: RequestOptions,
  ): ApiPromise<DomainName, DomainNamesApi.GetDomainNameError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainnames/{domainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: domainNameSchema },
        errorFactory: DomainNamesApi.GetDomainNameError,
      },
      options,
    );
  }

  /**
   * Get Domain Name
   *
   * @remarks
   * Gets a domain name.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainNameAmazonApiGatewayDomainNamesApi(
    request: DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDomainNameResponse, DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDomainNameResponseSchema },
        errorFactory: DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError,
      },
      options,
    );
  }

  /**
   * Get Domain Names
   *
   * @remarks
   * Represents a collection of DomainName resources.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.GetDomainNamesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainNames(
    request: DomainNamesApi.GetDomainNamesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DomainNames, DomainNamesApi.GetDomainNamesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainnames"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          {
            name: "resourceOwner",
            value: request.resourceOwner,
            schema: s.optional(s.lazy(() => resourceOwnerSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: domainNamesSchema },
        errorFactory: DomainNamesApi.GetDomainNamesError,
      },
      options,
    );
  }

  /**
   * Get Domain Names
   *
   * @remarks
   * Gets the domain names for an AWS account.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainNamesAmazonApiGatewayDomainNamesApi(
    request: DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetDomainNamesResponse, DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domainnames"),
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
        success: { kind: "json", schema: getDomainNamesResponseSchema },
        errorFactory: DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError,
      },
      options,
    );
  }

  /**
   * Update Domain Name
   *
   * @remarks
   * Changes information about the DomainName resource.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.UpdateDomainNameError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomainName(
    request: DomainNamesApi.UpdateDomainNameRequest,
    options?: RequestOptions,
  ): ApiPromise<DomainName, DomainNamesApi.UpdateDomainNameError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/domainnames/{domainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainnamesRequestUpdateDomainNameSchema)),
        },
      },
      {
        success: { kind: "json", schema: domainNameSchema },
        errorFactory: DomainNamesApi.UpdateDomainNameError,
      },
      options,
    );
  }

  /**
   * Update Domain Name
   *
   * @remarks
   * Updates a domain name.
   *
   * @returns Success
   *
   * @throws {@link DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomainNameAmazonApiGatewayDomainNamesApi(
    request: DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateDomainNameResponse,
    DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainnamesRequestUpdateDomainNameSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDomainNameResponseSchema },
        errorFactory: DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError,
      },
      options,
    );
  }
}

export namespace DomainNamesApi {
  export type CreateDomainNameRequest = {
    body?: DomainnamesRequest;
  };

  export class CreateDomainNameError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainNameError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreateDomainName1Request = {
    body?: V2DomainnamesRequest;
  };

  export class CreateDomainName1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainName1Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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

  export type DeleteDomainNameRequest = {
    /** The name of the DomainName resource to be deleted. */
    domainName: string;
    /**
     * The identifier for the domain name resource. Supported only for private custom domain names.
     */
    domainNameId?: string;
  };

  export class DeleteDomainNameError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainNameError> = [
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

  export type DeleteDomainNameAmazonApiGatewayDomainNamesApiRequest = {
    /** The domain name. */
    domainName: string;
  };

  export class DeleteDomainNameAmazonApiGatewayDomainNamesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainNameAmazonApiGatewayDomainNamesApiError> = [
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

  export type GetDomainNameRequest = {
    /** The name of the DomainName resource. */
    domainName: string;
    /** The identifier for the domain name resource. Required for private custom domain names. */
    domainNameId?: string;
  };

  export class GetDomainNameError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainNameError> = [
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

  export type GetDomainNameAmazonApiGatewayDomainNamesApiRequest = {
    /** The domain name. */
    domainName: string;
  };

  export class GetDomainNameAmazonApiGatewayDomainNamesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainNameAmazonApiGatewayDomainNamesApiError> = [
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

  export type GetDomainNamesRequest = {
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
    /** The owner of the domain name access association. */
    resourceOwner?: ResourceOwner;
  };

  export class GetDomainNamesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainNamesError> = [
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

  export type GetDomainNamesAmazonApiGatewayDomainNamesApiRequest = {
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class GetDomainNamesAmazonApiGatewayDomainNamesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainNamesAmazonApiGatewayDomainNamesApiError> = [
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

  export type UpdateDomainNameRequest = {
    /** The name of the DomainName resource to be changed. */
    domainName: string;
    /**
     * The identifier for the domain name resource. Supported only for private custom domain names.
     */
    domainNameId?: string;
    body?: DomainnamesRequestUpdateDomainName;
  };

  export class UpdateDomainNameError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainNameError> = [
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

  export type UpdateDomainNameAmazonApiGatewayDomainNamesApiRequest = {
    /** The domain name. */
    domainName: string;
    body?: V2DomainnamesRequestUpdateDomainName;
  };

  export class UpdateDomainNameAmazonApiGatewayDomainNamesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainNameAmazonApiGatewayDomainNamesApiError> = [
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
