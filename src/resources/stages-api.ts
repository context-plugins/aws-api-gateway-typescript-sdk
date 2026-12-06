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
import { createStageResponseSchema, type CreateStageResponse } from "../models/create-stage-response.js";
import { getStageResponseSchema, type GetStageResponse } from "../models/get-stage-response.js";
import { getStagesResponseSchema, type GetStagesResponse } from "../models/get-stages-response.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restapisStagesRequestUpdateStageSchema,
  type RestapisStagesRequestUpdateStage,
} from "../models/restapis-stages-request-update-stage.js";
import {
  restapisStagesRequestSchema,
  type RestapisStagesRequest,
} from "../models/restapis-stages-request.js";
import { stageSchema, type Stage } from "../models/stage.js";
import { stagesSchema, type Stages } from "../models/stages.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { updateStageResponseSchema, type UpdateStageResponse } from "../models/update-stage-response.js";
import {
  v2ApisStagesRequestUpdateStageSchema,
  type V2ApisStagesRequestUpdateStage,
} from "../models/v2-apis-stages-request-update-stage.js";
import { v2ApisStagesRequestSchema, type V2ApisStagesRequest } from "../models/v2-apis-stages-request.js";
import type { Servers } from "../servers.js";

export class StagesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stage
   *
   * @remarks
   * Creates a new Stage resource that references a pre-existing Deployment for the API.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.CreateStageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStage(
    request: StagesApi.CreateStageRequest,
    options?: RequestOptions,
  ): ApiPromise<Stage, StagesApi.CreateStageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/stages"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisStagesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stageSchema },
        errorFactory: StagesApi.CreateStageError,
      },
      options,
    );
  }

  /**
   * Create Stage
   *
   * @remarks
   * Creates a Stage for an API.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.CreateStageAmazonApiGatewayStagesApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStageAmazonApiGatewayStagesApi(
    request: StagesApi.CreateStageAmazonApiGatewayStagesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateStageResponse, StagesApi.CreateStageAmazonApiGatewayStagesApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/stages"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisStagesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createStageResponseSchema },
        errorFactory: StagesApi.CreateStageAmazonApiGatewayStagesApiError,
      },
      options,
    );
  }

  /**
   * Delete Stage
   *
   * @remarks
   * Deletes a Stage resource.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.DeleteStageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteStage(
    request: StagesApi.DeleteStageRequest,
    options?: RequestOptions,
  ): ApiPromise<string, StagesApi.DeleteStageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/stages/{stageName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "stageName", value: request.stageName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: StagesApi.DeleteStageError,
      },
      options,
    );
  }

  /**
   * Delete Stage
   *
   * @remarks
   * Deletes a Stage.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.DeleteStageAmazonApiGatewayStagesApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteStageAmazonApiGatewayStagesApi(
    request: StagesApi.DeleteStageAmazonApiGatewayStagesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<string, StagesApi.DeleteStageAmazonApiGatewayStagesApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/stages/{StageName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "StageName", value: request.stageName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: StagesApi.DeleteStageAmazonApiGatewayStagesApiError,
      },
      options,
    );
  }

  /**
   * Get Stage
   *
   * @remarks
   * Gets information about a Stage resource.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.GetStageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStage(
    request: StagesApi.GetStageRequest,
    options?: RequestOptions,
  ): ApiPromise<Stage, StagesApi.GetStageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/stages/{stageName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "stageName", value: request.stageName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stageSchema },
        errorFactory: StagesApi.GetStageError,
      },
      options,
    );
  }

  /**
   * Get Stage
   *
   * @remarks
   * Gets a Stage.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.GetStageAmazonApiGatewayStagesApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStageAmazonApiGatewayStagesApi(
    request: StagesApi.GetStageAmazonApiGatewayStagesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetStageResponse, StagesApi.GetStageAmazonApiGatewayStagesApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/stages/{StageName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "StageName", value: request.stageName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getStageResponseSchema },
        errorFactory: StagesApi.GetStageAmazonApiGatewayStagesApiError,
      },
      options,
    );
  }

  /**
   * Get Stages
   *
   * @remarks
   * Gets information about one or more Stage resources.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.GetStagesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStages(
    request: StagesApi.GetStagesRequest,
    options?: RequestOptions,
  ): ApiPromise<Stages, StagesApi.GetStagesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/stages"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [{ name: "deploymentId", value: request.deploymentId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stagesSchema },
        errorFactory: StagesApi.GetStagesError,
      },
      options,
    );
  }

  /**
   * Get Stages
   *
   * @remarks
   * Gets the Stages for an API.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.GetStagesAmazonApiGatewayStagesApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStagesAmazonApiGatewayStagesApi(
    request: StagesApi.GetStagesAmazonApiGatewayStagesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetStagesResponse, StagesApi.GetStagesAmazonApiGatewayStagesApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/stages"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getStagesResponseSchema },
        errorFactory: StagesApi.GetStagesAmazonApiGatewayStagesApiError,
      },
      options,
    );
  }

  /**
   * Update Stage
   *
   * @remarks
   * Changes information about a Stage resource.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.UpdateStageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateStage(
    request: StagesApi.UpdateStageRequest,
    options?: RequestOptions,
  ): ApiPromise<Stage, StagesApi.UpdateStageError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/stages/{stageName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "stageName", value: request.stageName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisStagesRequestUpdateStageSchema)),
        },
      },
      {
        success: { kind: "json", schema: stageSchema },
        errorFactory: StagesApi.UpdateStageError,
      },
      options,
    );
  }

  /**
   * Update Stage
   *
   * @remarks
   * Updates a Stage.
   *
   * @returns Success
   *
   * @throws {@link StagesApi.UpdateStageAmazonApiGatewayStagesApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateStageAmazonApiGatewayStagesApi(
    request: StagesApi.UpdateStageAmazonApiGatewayStagesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateStageResponse, StagesApi.UpdateStageAmazonApiGatewayStagesApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/stages/{StageName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "StageName", value: request.stageName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisStagesRequestUpdateStageSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateStageResponseSchema },
        errorFactory: StagesApi.UpdateStageAmazonApiGatewayStagesApiError,
      },
      options,
    );
  }
}

export namespace StagesApi {
  export type CreateStageRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    body?: RestapisStagesRequest;
  };

  export class CreateStageError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStageError> = [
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

  export type CreateStageAmazonApiGatewayStagesApiRequest = {
    /** The API identifier. */
    apiId: string;
    body?: V2ApisStagesRequest;
  };

  export class CreateStageAmazonApiGatewayStagesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStageAmazonApiGatewayStagesApiError> = [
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

  export type DeleteStageRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The name of the Stage resource to delete. */
    stageName: string;
  };

  export class DeleteStageError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStageError> = [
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

  export type DeleteStageAmazonApiGatewayStagesApiRequest = {
    /** The API identifier. */
    apiId: string;
    /**
     * The stage name. Stage names can only contain alphanumeric characters, hyphens, and
     * underscores. Maximum length is 128 characters.
     */
    stageName: string;
  };

  export class DeleteStageAmazonApiGatewayStagesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStageAmazonApiGatewayStagesApiError> = [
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

  export type GetStageRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The name of the Stage resource to get information about. */
    stageName: string;
  };

  export class GetStageError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStageError> = [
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

  export type GetStageAmazonApiGatewayStagesApiRequest = {
    /** The API identifier. */
    apiId: string;
    /**
     * The stage name. Stage names can only contain alphanumeric characters, hyphens, and
     * underscores. Maximum length is 128 characters.
     */
    stageName: string;
  };

  export class GetStageAmazonApiGatewayStagesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStageAmazonApiGatewayStagesApiError> = [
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

  export type GetStagesRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The stages' deployment identifiers. */
    deploymentId?: string;
  };

  export class GetStagesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStagesError> = [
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

  export type GetStagesAmazonApiGatewayStagesApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: string;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class GetStagesAmazonApiGatewayStagesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStagesAmazonApiGatewayStagesApiError> = [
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

  export type UpdateStageRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The name of the Stage resource to change information about. */
    stageName: string;
    body?: RestapisStagesRequestUpdateStage;
  };

  export class UpdateStageError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStageError> = [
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

  export type UpdateStageAmazonApiGatewayStagesApiRequest = {
    /** The API identifier. */
    apiId: string;
    /**
     * The stage name. Stage names can contain only alphanumeric characters, hyphens, and
     * underscores, or be $default. Maximum length is 128 characters.
     */
    stageName: string;
    body?: V2ApisStagesRequestUpdateStage;
  };

  export class UpdateStageAmazonApiGatewayStagesApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStageAmazonApiGatewayStagesApiError> = [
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
