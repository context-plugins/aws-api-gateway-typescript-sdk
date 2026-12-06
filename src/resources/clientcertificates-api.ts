import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { clientCertificateSchema, type ClientCertificate } from "../models/client-certificate.js";
import { clientCertificatesSchema, type ClientCertificates } from "../models/client-certificates.js";
import {
  clientcertificatesRequestGenerateClientCertificateSchema,
  type ClientcertificatesRequestGenerateClientCertificate,
} from "../models/clientcertificates-request-generate-client-certificate.js";
import {
  clientcertificatesRequestSchema,
  type ClientcertificatesRequest,
} from "../models/clientcertificates-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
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

export class ClientcertificatesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Client Certificate
   *
   * @remarks
   * Deletes the ClientCertificate resource.
   *
   * @returns Success
   *
   * @throws {@link ClientcertificatesApi.DeleteClientCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteClientCertificate(
    request: ClientcertificatesApi.DeleteClientCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ClientcertificatesApi.DeleteClientCertificateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/clientcertificates/{clientCertificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clientCertificateId", value: request.clientCertificateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ClientcertificatesApi.DeleteClientCertificateError,
      },
      options,
    );
  }

  /**
   * Generate Client Certificate
   *
   * @remarks
   * Generates a ClientCertificate resource.
   *
   * @returns Success
   *
   * @throws {@link ClientcertificatesApi.GenerateClientCertificateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateClientCertificate(
    request: ClientcertificatesApi.GenerateClientCertificateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ClientCertificate, ClientcertificatesApi.GenerateClientCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/clientcertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clientcertificatesRequestGenerateClientCertificateSchema)),
        },
      },
      {
        success: { kind: "json", schema: clientCertificateSchema },
        errorFactory: ClientcertificatesApi.GenerateClientCertificateError,
      },
      options,
    );
  }

  /**
   * Get Client Certificate
   *
   * @remarks
   * Gets information about the current ClientCertificate resource.
   *
   * @returns Success
   *
   * @throws {@link ClientcertificatesApi.GetClientCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClientCertificate(
    request: ClientcertificatesApi.GetClientCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<ClientCertificate, ClientcertificatesApi.GetClientCertificateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/clientcertificates/{clientCertificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clientCertificateId", value: request.clientCertificateId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: clientCertificateSchema },
        errorFactory: ClientcertificatesApi.GetClientCertificateError,
      },
      options,
    );
  }

  /**
   * Get Client Certificates
   *
   * @remarks
   * Gets a collection of ClientCertificate resources.
   *
   * @returns Success
   *
   * @throws {@link ClientcertificatesApi.GetClientCertificatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClientCertificates(
    request: ClientcertificatesApi.GetClientCertificatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ClientCertificates, ClientcertificatesApi.GetClientCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/clientcertificates"),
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
        success: { kind: "json", schema: clientCertificatesSchema },
        errorFactory: ClientcertificatesApi.GetClientCertificatesError,
      },
      options,
    );
  }

  /**
   * Update Client Certificate
   *
   * @remarks
   * Changes information about an ClientCertificate resource.
   *
   * @returns Success
   *
   * @throws {@link ClientcertificatesApi.UpdateClientCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateClientCertificate(
    request: ClientcertificatesApi.UpdateClientCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<ClientCertificate, ClientcertificatesApi.UpdateClientCertificateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/clientcertificates/{clientCertificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clientCertificateId", value: request.clientCertificateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clientcertificatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: clientCertificateSchema },
        errorFactory: ClientcertificatesApi.UpdateClientCertificateError,
      },
      options,
    );
  }
}

export namespace ClientcertificatesApi {
  export type DeleteClientCertificateRequest = {
    /** The identifier of the ClientCertificate resource to be deleted. */
    clientCertificateId: string;
  };

  export class DeleteClientCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteClientCertificateError> = [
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

  export type GenerateClientCertificateRequest = {
    body?: ClientcertificatesRequestGenerateClientCertificate;
  };

  export class GenerateClientCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateClientCertificateError> = [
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

  export type GetClientCertificateRequest = {
    /** The identifier of the ClientCertificate resource to be described. */
    clientCertificateId: string;
  };

  export class GetClientCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClientCertificateError> = [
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

  export type GetClientCertificatesRequest = {
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
  };

  export class GetClientCertificatesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClientCertificatesError> = [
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

  export type UpdateClientCertificateRequest = {
    /** The identifier of the ClientCertificate resource to be updated. */
    clientCertificateId: string;
    body?: ClientcertificatesRequest;
  };

  export class UpdateClientCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateClientCertificateError> = [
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
