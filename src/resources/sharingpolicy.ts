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
  getPortalProductSharingPolicyResponseSchema,
  type GetPortalProductSharingPolicyResponse,
} from "../models/get-portal-product-sharing-policy-response.js";
import {
  v2PortalproductsSharingpolicyRequestSchema,
  type V2PortalproductsSharingpolicyRequest,
} from "../models/v2-portalproducts-sharingpolicy-request.js";
import type { Servers } from "../servers.js";

export class Sharingpolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Portal Product Sharing Policy
   *
   * @remarks
   * Deletes the sharing policy for a portal product.
   *
   * @returns Success
   *
   * @throws {@link Sharingpolicy.DeletePortalProductSharingPolicyError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePortalProductSharingPolicy(
    request: Sharingpolicy.DeletePortalProductSharingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Sharingpolicy.DeletePortalProductSharingPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}/sharingpolicy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Sharingpolicy.DeletePortalProductSharingPolicyError,
      },
      options,
    );
  }

  /**
   * Get Portal Product Sharing Policy
   *
   * @remarks
   * Gets the sharing policy for a portal product.
   *
   * @returns Success
   *
   * @throws {@link Sharingpolicy.GetPortalProductSharingPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPortalProductSharingPolicy(
    request: Sharingpolicy.GetPortalProductSharingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPortalProductSharingPolicyResponse, Sharingpolicy.GetPortalProductSharingPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}/sharingpolicy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPortalProductSharingPolicyResponseSchema },
        errorFactory: Sharingpolicy.GetPortalProductSharingPolicyError,
      },
      options,
    );
  }

  /**
   * Put Portal Product Sharing Policy
   *
   * @remarks
   * Updates the sharing policy for a portal product.
   *
   * @returns Success
   *
   * @throws {@link Sharingpolicy.PutPortalProductSharingPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putPortalProductSharingPolicy(
    request: Sharingpolicy.PutPortalProductSharingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Sharingpolicy.PutPortalProductSharingPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/portalproducts/{PortalProductId}/sharingpolicy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalProductId", value: request.portalProductId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2PortalproductsSharingpolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Sharingpolicy.PutPortalProductSharingPolicyError,
      },
      options,
    );
  }
}

export namespace Sharingpolicy {
  export type DeletePortalProductSharingPolicyRequest = {
    /** The portal product identifier. */
    portalProductId: string;
  };

  export class DeletePortalProductSharingPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePortalProductSharingPolicyError> = [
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

  export type GetPortalProductSharingPolicyRequest = {
    /** The portal product identifier. */
    portalProductId: string;
  };

  export class GetPortalProductSharingPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPortalProductSharingPolicyError> = [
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

  export type PutPortalProductSharingPolicyRequest = {
    /** The portal product identifier. */
    portalProductId: string;
    body?: V2PortalproductsSharingpolicyRequest;
  };

  export class PutPortalProductSharingPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutPortalProductSharingPolicyError> = [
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
