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
  createProductPageResponseSchema,
  type CreateProductPageResponse,
} from "../models/create-product-page-response.js";
import {
  getProductPageResponseSchema,
  type GetProductPageResponse,
} from "../models/get-product-page-response.js";
import {
  listProductPagesResponseSchema,
  type ListProductPagesResponse,
} from "../models/list-product-pages-response.js";
import {
  updateProductPageResponseSchema,
  type UpdateProductPageResponse,
} from "../models/update-product-page-response.js";
import {
  v2PortalproductsProductpagesRequestUpdateProductPageSchema,
  type V2PortalproductsProductpagesRequestUpdateProductPage,
} from "../models/v2-portalproducts-productpages-request-update-product-page.js";
import {
  v2PortalproductsProductpagesRequestSchema,
  type V2PortalproductsProductpagesRequest,
} from "../models/v2-portalproducts-productpages-request.js";
import type { Servers } from "../servers.js";

export class Productpages {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Product Page
   *
   * @remarks
   * Creates a new product page for a portal product.
   *
   * @returns Success
   *
   * @throws {@link Productpages.CreateProductPageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProductPage(
    request: Productpages.CreateProductPageRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProductPageResponse, Productpages.CreateProductPageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}/productpages"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2PortalproductsProductpagesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProductPageResponseSchema },
        errorFactory: Productpages.CreateProductPageError,
      },
      options,
    );
  }

  /**
   * Delete Product Page
   *
   * @remarks
   * Deletes a product page of a portal product.
   *
   * @returns Success
   *
   * @throws {@link Productpages.DeleteProductPageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProductPage(
    request: Productpages.DeleteProductPageRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Productpages.DeleteProductPageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/portalproducts/{PortalProductId}/productpages/{ProductPageId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PortalProductId", value: request.portalProductId, schema: s.string() },
          { name: "ProductPageId", value: request.productPageId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Productpages.DeleteProductPageError,
      },
      options,
    );
  }

  /**
   * Get Product Page
   *
   * @remarks
   * Gets a product page of a portal product.
   *
   * @returns Success
   *
   * @throws {@link Productpages.GetProductPageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProductPage(
    request: Productpages.GetProductPageRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProductPageResponse, Productpages.GetProductPageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/portalproducts/{PortalProductId}/productpages/{ProductPageId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PortalProductId", value: request.portalProductId, schema: s.string() },
          { name: "ProductPageId", value: request.productPageId, schema: s.string() },
        ],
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
        success: { kind: "json", schema: getProductPageResponseSchema },
        errorFactory: Productpages.GetProductPageError,
      },
      options,
    );
  }

  /**
   * List Product Pages
   *
   * @remarks
   * Lists the product pages for a portal product.
   *
   * @returns Success
   *
   * @throws {@link Productpages.ListProductPagesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProductPages(
    request: Productpages.ListProductPagesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProductPagesResponse, Productpages.ListProductPagesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}/productpages"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listProductPagesResponseSchema },
        errorFactory: Productpages.ListProductPagesError,
      },
      options,
    );
  }

  /**
   * Update Product Page
   *
   * @remarks
   * Updates a product page of a portal product.
   *
   * @returns Success
   *
   * @throws {@link Productpages.UpdateProductPageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateProductPage(
    request: Productpages.UpdateProductPageRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProductPageResponse, Productpages.UpdateProductPageError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/portalproducts/{PortalProductId}/productpages/{ProductPageId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PortalProductId", value: request.portalProductId, schema: s.string() },
          { name: "ProductPageId", value: request.productPageId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2PortalproductsProductpagesRequestUpdateProductPageSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProductPageResponseSchema },
        errorFactory: Productpages.UpdateProductPageError,
      },
      options,
    );
  }
}

export namespace Productpages {
  export type CreateProductPageRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    body?: V2PortalproductsProductpagesRequest;
  };

  export class CreateProductPageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProductPageError> = [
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

  export type DeleteProductPageRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    /** The portal product identifier. */
    productPageId: string;
  };

  export class DeleteProductPageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProductPageError> = [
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

  export type GetProductPageRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    /** The portal product identifier. */
    productPageId: string;
    /** The account ID of the resource owner of the portal product. */
    resourceOwnerAccountId?: string;
  };

  export class GetProductPageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProductPageError> = [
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

  export type ListProductPagesRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
    /** The account ID of the resource owner of the portal product. */
    resourceOwnerAccountId?: string;
  };

  export class ListProductPagesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProductPagesError> = [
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

  export type UpdateProductPageRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    /** The portal product identifier. */
    productPageId: string;
    body?: V2PortalproductsProductpagesRequestUpdateProductPage;
  };

  export class UpdateProductPageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProductPageError> = [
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
