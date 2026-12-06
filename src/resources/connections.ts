import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  getConnectionResponseSchema,
  type GetConnectionResponse,
} from "../models/get-connection-response.js";
import {
  payloadTooLargeExceptionSchema,
  type PayloadTooLargeException,
} from "../models/payload-too-large-exception.js";
import type { Servers } from "../servers.js";

export class Connections {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Connection
   *
   * @remarks
   * Delete the connection with the provided id.
   *
   * @returns Success
   *
   * @throws {@link Connections.DeleteConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnection(
    request: Connections.DeleteConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Connections.DeleteConnectionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonApiGatewayConnectionsApi("/@connections/{ConnectionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectionId", value: request.connectionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Connections.DeleteConnectionError,
      },
      options,
    );
  }

  /**
   * Get Connection
   *
   * @remarks
   * Get information about the connection with the provided id.
   *
   * @returns Success
   *
   * @throws {@link Connections.GetConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnection(
    request: Connections.GetConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectionResponse, Connections.GetConnectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonApiGatewayConnectionsApi("/@connections/{ConnectionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectionId", value: request.connectionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectionResponseSchema },
        errorFactory: Connections.GetConnectionError,
      },
      options,
    );
  }

  /**
   * Post To Connection
   *
   * @remarks
   * Sends the provided data to the specified connection.
   *
   * @returns Success
   *
   * @throws {@link Connections.PostToConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postToConnection(
    request: Connections.PostToConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Connections.PostToConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonApiGatewayConnectionsApi("/@connections/{ConnectionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectionId", value: request.connectionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Connections.PostToConnectionError,
      },
      options,
    );
  }
}

export namespace Connections {
  export type DeleteConnectionRequest = {
    connectionId: string;
  };

  export class DeleteConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error410", Record<string, unknown>>
      | Declared<"error429", Record<string, unknown>>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectionError> = [
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 410, kind: "error410", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 429, kind: "error429", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetConnectionRequest = {
    connectionId: string;
  };

  export class GetConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error410", Record<string, unknown>>
      | Declared<"error429", Record<string, unknown>>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectionError> = [
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 410, kind: "error410", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 429, kind: "error429", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type PostToConnectionRequest = {
    /** The identifier of the connection that a specific client is using. */
    connectionId: string;
    body?: string;
  };

  export class PostToConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error410", Record<string, unknown>>
      | Declared<"error429", Record<string, unknown>>
      | Declared<"payloadTooLargeException", PayloadTooLargeException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostToConnectionError> = [
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 410, kind: "error410", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 429, kind: "error429", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      {
        on: 413,
        kind: "payloadTooLargeException",
        decode: { kind: "json", schema: payloadTooLargeExceptionSchema },
      },
    ];
  }
}
