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
  createProductRestEndpointPageResponseSchema,
  type CreateProductRestEndpointPageResponse,
} from "../models/create-product-rest-endpoint-page-response.js";
import {
  getProductRestEndpointPageResponseSchema,
  type GetProductRestEndpointPageResponse,
} from "../models/get-product-rest-endpoint-page-response.js";
import {
  listProductRestEndpointPagesResponseSchema,
  type ListProductRestEndpointPagesResponse,
} from "../models/list-product-rest-endpoint-pages-response.js";
import {
  updateProductRestEndpointPageResponseSchema,
  type UpdateProductRestEndpointPageResponse,
} from "../models/update-product-rest-endpoint-page-response.js";
import {
  v2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPageSchema,
  type V2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPage,
} from "../models/v2-portalproducts-productrestendpointpages-request-update-product-rest-endpoint-page.js";
import {
  v2PortalproductsProductrestendpointpagesRequestSchema,
  type V2PortalproductsProductrestendpointpagesRequest,
} from "../models/v2-portalproducts-productrestendpointpages-request.js";
import type { Servers } from "../servers.js";

export class Productrestendpointpages {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Product Rest Endpoint Page
   *
   * @remarks
   * Creates a product REST endpoint page for a portal product.
   *
   * @returns Success
   *
   * @throws {@link Productrestendpointpages.CreateProductRestEndpointPageError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProductRestEndpointPage(
    request: Productrestendpointpages.CreateProductRestEndpointPageRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateProductRestEndpointPageResponse,
    Productrestendpointpages.CreateProductRestEndpointPageError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}/productrestendpointpages"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2PortalproductsProductrestendpointpagesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProductRestEndpointPageResponseSchema },
        errorFactory: Productrestendpointpages.CreateProductRestEndpointPageError,
      },
      options,
    );
  }

  /**
   * Delete Product Rest Endpoint Page
   *
   * @remarks
   * Deletes a product REST endpoint page.
   *
   * @returns Success
   *
   * @throws {@link Productrestendpointpages.DeleteProductRestEndpointPageError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProductRestEndpointPage(
    request: Productrestendpointpages.DeleteProductRestEndpointPageRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Productrestendpointpages.DeleteProductRestEndpointPageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/portalproducts/{PortalProductId}/productrestendpointpages/{ProductRestEndpointPageId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PortalProductId", value: request.portalProductId, schema: s.string() },
          { name: "ProductRestEndpointPageId", value: request.productRestEndpointPageId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Productrestendpointpages.DeleteProductRestEndpointPageError,
      },
      options,
    );
  }

  /**
   * Get Product Rest Endpoint Page
   *
   * @remarks
   * Gets a product REST endpoint page.
   *
   * @returns Success
   *
   * @throws {@link Productrestendpointpages.GetProductRestEndpointPageError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProductRestEndpointPage(
    request: Productrestendpointpages.GetProductRestEndpointPageRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetProductRestEndpointPageResponse,
    Productrestendpointpages.GetProductRestEndpointPageError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/portalproducts/{PortalProductId}/productrestendpointpages/{ProductRestEndpointPageId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PortalProductId", value: request.portalProductId, schema: s.string() },
          { name: "ProductRestEndpointPageId", value: request.productRestEndpointPageId, schema: s.string() },
        ],
        query: [
          {
            name: "includeRawDisplayContent",
            value: request.includeRawDisplayContent,
            schema: s.optional(s.string()),
          },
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
        success: { kind: "json", schema: getProductRestEndpointPageResponseSchema },
        errorFactory: Productrestendpointpages.GetProductRestEndpointPageError,
      },
      options,
    );
  }

  /**
   * List Product Rest Endpoint Pages
   *
   * @remarks
   * Lists the product REST endpoint pages of a portal product.
   *
   * @returns Success
   *
   * @throws {@link Productrestendpointpages.ListProductRestEndpointPagesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProductRestEndpointPages(
    request: Productrestendpointpages.ListProductRestEndpointPagesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListProductRestEndpointPagesResponse,
    Productrestendpointpages.ListProductRestEndpointPagesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}/productrestendpointpages"),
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
        success: { kind: "json", schema: listProductRestEndpointPagesResponseSchema },
        errorFactory: Productrestendpointpages.ListProductRestEndpointPagesError,
      },
      options,
    );
  }

  /**
   * Update Product Rest Endpoint Page
   *
   * @remarks
   * Updates a product REST endpoint page.
   *
   * @returns Success
   *
   * @throws {@link Productrestendpointpages.UpdateProductRestEndpointPageError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateProductRestEndpointPage(
    request: Productrestendpointpages.UpdateProductRestEndpointPageRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateProductRestEndpointPageResponse,
    Productrestendpointpages.UpdateProductRestEndpointPageError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/portalproducts/{PortalProductId}/productrestendpointpages/{ProductRestEndpointPageId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PortalProductId", value: request.portalProductId, schema: s.string() },
          { name: "ProductRestEndpointPageId", value: request.productRestEndpointPageId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPageSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateProductRestEndpointPageResponseSchema },
        errorFactory: Productrestendpointpages.UpdateProductRestEndpointPageError,
      },
      options,
    );
  }
}

export namespace Productrestendpointpages {
  export type CreateProductRestEndpointPageRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    body?: V2PortalproductsProductrestendpointpagesRequest;
  };

  export class CreateProductRestEndpointPageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProductRestEndpointPageError> = [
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

  export type DeleteProductRestEndpointPageRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    /** The product REST endpoint identifier. */
    productRestEndpointPageId: string;
  };

  export class DeleteProductRestEndpointPageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProductRestEndpointPageError> = [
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

  export type GetProductRestEndpointPageRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    /** The product REST endpoint identifier. */
    productRestEndpointPageId: string;
    /** The query parameter to include raw display content. */
    includeRawDisplayContent?: string;
    /** The account ID of the resource owner of the portal product. */
    resourceOwnerAccountId?: string;
  };

  export class GetProductRestEndpointPageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProductRestEndpointPageError> = [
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

  export type ListProductRestEndpointPagesRequest = {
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

  export class ListProductRestEndpointPagesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProductRestEndpointPagesError> = [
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

  export type UpdateProductRestEndpointPageRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    /** The product REST endpoint identifier. */
    productRestEndpointPageId: string;
    body?: V2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPage;
  };

  export class UpdateProductRestEndpointPageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProductRestEndpointPageError> = [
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
