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
  apigatewayNotFoundExceptionSchema,
  type ApigatewayNotFoundException,
} from "../models/apigateway-not-found-exception.js";
import {
  apigatewayTooManyRequestsExceptionSchema,
  type ApigatewayTooManyRequestsException,
} from "../models/apigateway-too-many-requests-exception.js";
import {
  createPortalProductResponseSchema,
  type CreatePortalProductResponse,
} from "../models/create-portal-product-response.js";
import {
  getPortalProductResponseSchema,
  type GetPortalProductResponse,
} from "../models/get-portal-product-response.js";
import {
  listPortalProductsResponseSchema,
  type ListPortalProductsResponse,
} from "../models/list-portal-products-response.js";
import {
  updatePortalProductResponseSchema,
  type UpdatePortalProductResponse,
} from "../models/update-portal-product-response.js";
import {
  v2PortalproductsRequestUpdatePortalProductSchema,
  type V2PortalproductsRequestUpdatePortalProduct,
} from "../models/v2-portalproducts-request-update-portal-product.js";
import {
  v2PortalproductsRequestSchema,
  type V2PortalproductsRequest,
} from "../models/v2-portalproducts-request.js";
import type { Servers } from "../servers.js";

export class Portalproducts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Portal Product
   *
   * @remarks
   * Creates a new portal product.
   *
   * @returns Success
   *
   * @throws {@link Portalproducts.CreatePortalProductError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPortalProduct(
    request: Portalproducts.CreatePortalProductRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePortalProductResponse, Portalproducts.CreatePortalProductError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/portalproducts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2PortalproductsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPortalProductResponseSchema },
        errorFactory: Portalproducts.CreatePortalProductError,
      },
      options,
    );
  }

  /**
   * Delete Portal Product
   *
   * @remarks
   * Deletes a portal product.
   *
   * @returns Success
   *
   * @throws {@link Portalproducts.DeletePortalProductError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePortalProduct(
    request: Portalproducts.DeletePortalProductRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Portalproducts.DeletePortalProductError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Portalproducts.DeletePortalProductError,
      },
      options,
    );
  }

  /**
   * Get Portal Product
   *
   * @remarks
   * Gets a portal product.
   *
   * @returns Success
   *
   * @throws {@link Portalproducts.GetPortalProductError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPortalProduct(
    request: Portalproducts.GetPortalProductRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPortalProductResponse, Portalproducts.GetPortalProductError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [
          {
            name: "resourceOwnerAccountId",
            value: request.resourceOwnerAccountId,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPortalProductResponseSchema },
        errorFactory: Portalproducts.GetPortalProductError,
      },
      options,
    );
  }

  /**
   * List Portal Products
   *
   * @remarks
   * Lists portal products.
   *
   * @returns Success
   *
   * @throws {@link Portalproducts.ListPortalProductsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPortalProducts(
    request: Portalproducts.ListPortalProductsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPortalProductsResponse, Portalproducts.ListPortalProductsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/portalproducts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "resourceOwner", value: request.resourceOwner, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPortalProductsResponseSchema },
        errorFactory: Portalproducts.ListPortalProductsError,
      },
      options,
    );
  }

  /**
   * Update Portal Product
   *
   * @remarks
   * Updates the portal product.
   *
   * @returns Success
   *
   * @throws {@link Portalproducts.UpdatePortalProductError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePortalProduct(
    request: Portalproducts.UpdatePortalProductRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePortalProductResponse, Portalproducts.UpdatePortalProductError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2PortalproductsRequestUpdatePortalProductSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePortalProductResponseSchema },
        errorFactory: Portalproducts.UpdatePortalProductError,
      },
      options,
    );
  }
}

export namespace Portalproducts {
  export type CreatePortalProductRequest = {
    body?: V2PortalproductsRequest;
  };

  export class CreatePortalProductError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePortalProductError> = [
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
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DeletePortalProductRequest = {
    /** The portal product identifier. */
    portalProductId: string;
  };

  export class DeletePortalProductError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePortalProductError> = [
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

  export type GetPortalProductRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    /** The account ID of the resource owner of the portal product. */
    resourceOwnerAccountId?: string;
  };

  export class GetPortalProductError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPortalProductError> = [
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

  export type ListPortalProductsRequest = {
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
    /** The resource owner of the portal product. */
    resourceOwner?: string;
  };

  export class ListPortalProductsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPortalProductsError> = [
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
        on: 429,
        kind: "apigatewayTooManyRequestsException",
        decode: { kind: "json", schema: apigatewayTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdatePortalProductRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    body?: V2PortalproductsRequestUpdatePortalProduct;
  };

  export class UpdatePortalProductError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePortalProductError> = [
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
