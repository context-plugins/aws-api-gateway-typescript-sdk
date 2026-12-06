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
  createVpcLinkResponseSchema,
  type CreateVpcLinkResponse,
} from "../models/create-vpc-link-response.js";
import { getVpcLinkResponseSchema, type GetVpcLinkResponse } from "../models/get-vpc-link-response.js";
import { getVpcLinksResponseSchema, type GetVpcLinksResponse } from "../models/get-vpc-links-response.js";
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
import {
  updateVpcLinkResponseSchema,
  type UpdateVpcLinkResponse,
} from "../models/update-vpc-link-response.js";
import {
  v2VpclinksRequestUpdateVpcLinkSchema,
  type V2VpclinksRequestUpdateVpcLink,
} from "../models/v2-vpclinks-request-update-vpc-link.js";
import { v2VpclinksRequestSchema, type V2VpclinksRequest } from "../models/v2-vpclinks-request.js";
import { vpcLinkSchema, type VpcLink } from "../models/vpc-link.js";
import { vpcLinksSchema, type VpcLinks } from "../models/vpc-links.js";
import {
  vpclinksRequestUpdateVpcLinkSchema,
  type VpclinksRequestUpdateVpcLink,
} from "../models/vpclinks-request-update-vpc-link.js";
import { vpclinksRequestSchema, type VpclinksRequest } from "../models/vpclinks-request.js";
import type { Servers } from "../servers.js";

export class VpclinksApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Link
   *
   * @remarks
   * Creates a VPC link, under the caller's account in a selected region, in an asynchronous
   * operation that typically takes 2-4 minutes to complete and become operational. The caller must
   * have permissions to create and update VPC Endpoint services.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.CreateVpcLinkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcLink(
    request: VpclinksApi.CreateVpcLinkRequest = {},
    options?: RequestOptions,
  ): ApiPromise<VpcLink, VpclinksApi.CreateVpcLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/vpclinks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => vpclinksRequestSchema)) },
      },
      {
        success: { kind: "json", schema: vpcLinkSchema },
        errorFactory: VpclinksApi.CreateVpcLinkError,
      },
      options,
    );
  }

  /**
   * Create Vpc Link
   *
   * @remarks
   * Creates a VPC link.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.CreateVpcLink1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcLink1(
    request: VpclinksApi.CreateVpcLink1Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateVpcLinkResponse, VpclinksApi.CreateVpcLink1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/vpclinks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2VpclinksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVpcLinkResponseSchema },
        errorFactory: VpclinksApi.CreateVpcLink1Error,
      },
      options,
    );
  }

  /**
   * Delete Vpc Link
   *
   * @remarks
   * Deletes an existing VpcLink of a specified identifier.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.DeleteVpcLinkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcLink(
    request: VpclinksApi.DeleteVpcLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<string, VpclinksApi.DeleteVpcLinkError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/vpclinks/{vpcLinkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "vpcLinkId", value: request.vpcLinkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: VpclinksApi.DeleteVpcLinkError,
      },
      options,
    );
  }

  /**
   * Delete Vpc Link
   *
   * @remarks
   * Deletes a VPC link.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.DeleteVpcLink1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcLink1(
    request: VpclinksApi.DeleteVpcLink1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, VpclinksApi.DeleteVpcLink1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/vpclinks/{VpcLinkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "VpcLinkId", value: request.vpcLinkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: VpclinksApi.DeleteVpcLink1Error,
      },
      options,
    );
  }

  /**
   * Get Vpc Link
   *
   * @remarks
   * Gets a specified VPC link under the caller's account in a region.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.GetVpcLinkError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpcLink(
    request: VpclinksApi.GetVpcLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<VpcLink, VpclinksApi.GetVpcLinkError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/vpclinks/{vpcLinkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "vpcLinkId", value: request.vpcLinkId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: vpcLinkSchema },
        errorFactory: VpclinksApi.GetVpcLinkError,
      },
      options,
    );
  }

  /**
   * Get Vpc Link
   *
   * @remarks
   * Gets a VPC link.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.GetVpcLink1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpcLink1(
    request: VpclinksApi.GetVpcLink1Request,
    options?: RequestOptions,
  ): ApiPromise<GetVpcLinkResponse, VpclinksApi.GetVpcLink1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/vpclinks/{VpcLinkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "VpcLinkId", value: request.vpcLinkId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getVpcLinkResponseSchema },
        errorFactory: VpclinksApi.GetVpcLink1Error,
      },
      options,
    );
  }

  /**
   * Get Vpc Links
   *
   * @remarks
   * Gets the VpcLinks collection under the caller's account in a selected region.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.GetVpcLinksError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpcLinks(
    request: VpclinksApi.GetVpcLinksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<VpcLinks, VpclinksApi.GetVpcLinksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/vpclinks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: vpcLinksSchema },
        errorFactory: VpclinksApi.GetVpcLinksError,
      },
      options,
    );
  }

  /**
   * Get Vpc Links
   *
   * @remarks
   * Gets a collection of VPC links.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpcLinksAmazonApiGatewayVpclinksApi(
    request: VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetVpcLinksResponse, VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/vpclinks"),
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
        success: { kind: "json", schema: getVpcLinksResponseSchema },
        errorFactory: VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError,
      },
      options,
    );
  }

  /**
   * Update Vpc Link
   *
   * @remarks
   * Updates an existing VpcLink of a specified identifier.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.UpdateVpcLinkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateVpcLink(
    request: VpclinksApi.UpdateVpcLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<VpcLink, VpclinksApi.UpdateVpcLinkError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/vpclinks/{vpcLinkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "vpcLinkId", value: request.vpcLinkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => vpclinksRequestUpdateVpcLinkSchema)),
        },
      },
      {
        success: { kind: "json", schema: vpcLinkSchema },
        errorFactory: VpclinksApi.UpdateVpcLinkError,
      },
      options,
    );
  }

  /**
   * Update Vpc Link
   *
   * @remarks
   * Updates a VPC link.
   *
   * @returns Success
   *
   * @throws {@link VpclinksApi.UpdateVpcLink1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateVpcLink1(
    request: VpclinksApi.UpdateVpcLink1Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateVpcLinkResponse, VpclinksApi.UpdateVpcLink1Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/vpclinks/{VpcLinkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "VpcLinkId", value: request.vpcLinkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2VpclinksRequestUpdateVpcLinkSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateVpcLinkResponseSchema },
        errorFactory: VpclinksApi.UpdateVpcLink1Error,
      },
      options,
    );
  }
}

export namespace VpclinksApi {
  export type CreateVpcLinkRequest = {
    body?: VpclinksRequest;
  };

  export class CreateVpcLinkError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcLinkError> = [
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

  export type CreateVpcLink1Request = {
    body?: V2VpclinksRequest;
  };

  export class CreateVpcLink1Error extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcLink1Error> = [
      {
        on: 400,
        kind: "apigatewayBadRequestException",
        decode: { kind: "json", schema: apigatewayBadRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DeleteVpcLinkRequest = {
    /** The identifier of the VpcLink. It is used in an Integration to reference this VpcLink. */
    vpcLinkId: string;
  };

  export class DeleteVpcLinkError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpcLinkError> = [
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

  export type DeleteVpcLink1Request = {
    /** The ID of the VPC link. */
    vpcLinkId: string;
  };

  export class DeleteVpcLink1Error extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpcLink1Error> = [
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

  export type GetVpcLinkRequest = {
    /** The identifier of the VpcLink. It is used in an Integration to reference this VpcLink. */
    vpcLinkId: string;
  };

  export class GetVpcLinkError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVpcLinkError> = [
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

  export type GetVpcLink1Request = {
    /** The ID of the VPC link. */
    vpcLinkId: string;
  };

  export class GetVpcLink1Error extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVpcLink1Error> = [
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

  export type GetVpcLinksRequest = {
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
  };

  export class GetVpcLinksError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVpcLinksError> = [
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

  export type GetVpcLinksAmazonApiGatewayVpclinksApiRequest = {
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class GetVpcLinksAmazonApiGatewayVpclinksApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVpcLinksAmazonApiGatewayVpclinksApiError> = [
      {
        on: 400,
        kind: "apigatewayBadRequestException",
        decode: { kind: "json", schema: apigatewayBadRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateVpcLinkRequest = {
    /** The identifier of the VpcLink. It is used in an Integration to reference this VpcLink. */
    vpcLinkId: string;
    body?: VpclinksRequestUpdateVpcLink;
  };

  export class UpdateVpcLinkError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVpcLinkError> = [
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

  export type UpdateVpcLink1Request = {
    /** The ID of the VPC link. */
    vpcLinkId: string;
    body?: V2VpclinksRequestUpdateVpcLink;
  };

  export class UpdateVpcLink1Error extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVpcLink1Error> = [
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
}
