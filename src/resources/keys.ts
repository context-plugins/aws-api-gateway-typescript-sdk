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
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { usagePlanKeySchema, type UsagePlanKey } from "../models/usage-plan-key.js";
import { usagePlanKeysSchema, type UsagePlanKeys } from "../models/usage-plan-keys.js";
import {
  usageplansKeysRequestSchema,
  type UsageplansKeysRequest,
} from "../models/usageplans-keys-request.js";
import type { Servers } from "../servers.js";

export class Keys {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Usage Plan Key
   *
   * @remarks
   * Creates a usage plan key for adding an existing API key to a usage plan.
   *
   * @returns Success
   *
   * @throws {@link Keys.CreateUsagePlanKeyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUsagePlanKey(
    request: Keys.CreateUsagePlanKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<UsagePlanKey, Keys.CreateUsagePlanKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}/keys"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "usagePlanId", value: request.usagePlanId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usageplansKeysRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: usagePlanKeySchema },
        errorFactory: Keys.CreateUsagePlanKeyError,
      },
      options,
    );
  }

  /**
   * Delete Usage Plan Key
   *
   * @remarks
   * Deletes a usage plan key and remove the underlying API key from the associated usage plan.
   *
   * @returns Success
   *
   * @throws {@link Keys.DeleteUsagePlanKeyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUsagePlanKey(
    request: Keys.DeleteUsagePlanKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Keys.DeleteUsagePlanKeyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}/keys/{keyId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "usagePlanId", value: request.usagePlanId, schema: s.string() },
          { name: "keyId", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Keys.DeleteUsagePlanKeyError,
      },
      options,
    );
  }

  /**
   * Get Usage Plan Key
   *
   * @remarks
   * Gets a usage plan key of a given key identifier.
   *
   * @returns Success
   *
   * @throws {@link Keys.GetUsagePlanKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUsagePlanKey(
    request: Keys.GetUsagePlanKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<UsagePlanKey, Keys.GetUsagePlanKeyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}/keys/{keyId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "usagePlanId", value: request.usagePlanId, schema: s.string() },
          { name: "keyId", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usagePlanKeySchema },
        errorFactory: Keys.GetUsagePlanKeyError,
      },
      options,
    );
  }

  /**
   * Get Usage Plan Keys
   *
   * @remarks
   * Gets all the usage plan keys representing the API keys added to a specified usage plan.
   *
   * @returns Success
   *
   * @throws {@link Keys.GetUsagePlanKeysError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUsagePlanKeys(
    request: Keys.GetUsagePlanKeysRequest,
    options?: RequestOptions,
  ): ApiPromise<UsagePlanKeys, Keys.GetUsagePlanKeysError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}/keys"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "usagePlanId", value: request.usagePlanId, schema: s.string() }],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usagePlanKeysSchema },
        errorFactory: Keys.GetUsagePlanKeysError,
      },
      options,
    );
  }
}

export namespace Keys {
  export type CreateUsagePlanKeyRequest = {
    /**
     * The Id of the UsagePlan resource representing the usage plan containing the to-be-created
     * UsagePlanKey resource representing a plan customer.
     */
    usagePlanId: string;
    body?: UsageplansKeysRequest;
  };

  export class CreateUsagePlanKeyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUsagePlanKeyError> = [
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

  export type DeleteUsagePlanKeyRequest = {
    /**
     * The Id of the UsagePlan resource representing the usage plan containing the to-be-deleted
     * UsagePlanKey resource representing a plan customer.
     */
    usagePlanId: string;
    /** The Id of the UsagePlanKey resource to be deleted. */
    keyId: string;
  };

  export class DeleteUsagePlanKeyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUsagePlanKeyError> = [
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

  export type GetUsagePlanKeyRequest = {
    /**
     * The Id of the UsagePlan resource representing the usage plan containing the to-be-retrieved
     * UsagePlanKey resource representing a plan customer.
     */
    usagePlanId: string;
    /** The key Id of the to-be-retrieved UsagePlanKey resource representing a plan customer. */
    keyId: string;
  };

  export class GetUsagePlanKeyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsagePlanKeyError> = [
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

  export type GetUsagePlanKeysRequest = {
    /**
     * The Id of the UsagePlan resource representing the usage plan containing the to-be-retrieved
     * UsagePlanKey resource representing a plan customer.
     */
    usagePlanId: string;
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
    /** A query parameter specifying the name of the to-be-returned usage plan keys. */
    name?: string;
  };

  export class GetUsagePlanKeysError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsagePlanKeysError> = [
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
}
