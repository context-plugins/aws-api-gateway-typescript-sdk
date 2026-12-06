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
import { usagePlanSchema, type UsagePlan } from "../models/usage-plan.js";
import { usagePlansSchema, type UsagePlans } from "../models/usage-plans.js";
import {
  usageplansRequestUpdateUsagePlanSchema,
  type UsageplansRequestUpdateUsagePlan,
} from "../models/usageplans-request-update-usage-plan.js";
import { usageplansRequestSchema, type UsageplansRequest } from "../models/usageplans-request.js";
import type { Servers } from "../servers.js";

export class UsagePlansApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Usage Plan
   *
   * @remarks
   * Creates a usage plan with the throttle and quota limits, as well as the associated API stages,
   * specified in the payload.
   *
   * @returns Success
   *
   * @throws {@link UsagePlansApi.CreateUsagePlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUsagePlan(
    request: UsagePlansApi.CreateUsagePlanRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsagePlan, UsagePlansApi.CreateUsagePlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/usageplans"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usageplansRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: usagePlanSchema },
        errorFactory: UsagePlansApi.CreateUsagePlanError,
      },
      options,
    );
  }

  /**
   * Delete Usage Plan
   *
   * @remarks
   * Deletes a usage plan of a given plan Id.
   *
   * @returns Success
   *
   * @throws {@link UsagePlansApi.DeleteUsagePlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUsagePlan(
    request: UsagePlansApi.DeleteUsagePlanRequest,
    options?: RequestOptions,
  ): ApiPromise<string, UsagePlansApi.DeleteUsagePlanError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "usagePlanId", value: request.usagePlanId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: UsagePlansApi.DeleteUsagePlanError,
      },
      options,
    );
  }

  /**
   * Get Usage Plan
   *
   * @remarks
   * Gets a usage plan of a given plan identifier.
   *
   * @returns Success
   *
   * @throws {@link UsagePlansApi.GetUsagePlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUsagePlan(
    request: UsagePlansApi.GetUsagePlanRequest,
    options?: RequestOptions,
  ): ApiPromise<UsagePlan, UsagePlansApi.GetUsagePlanError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "usagePlanId", value: request.usagePlanId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usagePlanSchema },
        errorFactory: UsagePlansApi.GetUsagePlanError,
      },
      options,
    );
  }

  /**
   * Get Usage Plans
   *
   * @remarks
   * Gets all the usage plans of the caller's account.
   *
   * @returns Success
   *
   * @throws {@link UsagePlansApi.GetUsagePlansError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUsagePlans(
    request: UsagePlansApi.GetUsagePlansRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsagePlans, UsagePlansApi.GetUsagePlansError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/usageplans"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "keyId", value: request.keyId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usagePlansSchema },
        errorFactory: UsagePlansApi.GetUsagePlansError,
      },
      options,
    );
  }

  /**
   * Update Usage Plan
   *
   * @remarks
   * Updates a usage plan of a given plan Id.
   *
   * @returns Success
   *
   * @throws {@link UsagePlansApi.UpdateUsagePlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUsagePlan(
    request: UsagePlansApi.UpdateUsagePlanRequest,
    options?: RequestOptions,
  ): ApiPromise<UsagePlan, UsagePlansApi.UpdateUsagePlanError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "usagePlanId", value: request.usagePlanId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usageplansRequestUpdateUsagePlanSchema)),
        },
      },
      {
        success: { kind: "json", schema: usagePlanSchema },
        errorFactory: UsagePlansApi.UpdateUsagePlanError,
      },
      options,
    );
  }
}

export namespace UsagePlansApi {
  export type CreateUsagePlanRequest = {
    body?: UsageplansRequest;
  };

  export class CreateUsagePlanError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUsagePlanError> = [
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

  export type DeleteUsagePlanRequest = {
    /** The Id of the to-be-deleted usage plan. */
    usagePlanId: string;
  };

  export class DeleteUsagePlanError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUsagePlanError> = [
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

  export type GetUsagePlanRequest = {
    /** The identifier of the UsagePlan resource to be retrieved. */
    usagePlanId: string;
  };

  export class GetUsagePlanError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsagePlanError> = [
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

  export type GetUsagePlansRequest = {
    /** The current pagination position in the paged result set. */
    position?: string;
    /** The identifier of the API key associated with the usage plans. */
    keyId?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
  };

  export class GetUsagePlansError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsagePlansError> = [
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

  export type UpdateUsagePlanRequest = {
    /** The Id of the to-be-updated usage plan. */
    usagePlanId: string;
    body?: UsageplansRequestUpdateUsagePlan;
  };

  export class UpdateUsagePlanError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUsagePlanError> = [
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
