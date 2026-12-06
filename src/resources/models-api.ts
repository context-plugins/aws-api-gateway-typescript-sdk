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
import { createModelResponseSchema, type CreateModelResponse } from "../models/create-model-response.js";
import { getModelResponseSchema, type GetModelResponse } from "../models/get-model-response.js";
import { getModelsResponseSchema, type GetModelsResponse } from "../models/get-models-response.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { modelSchema, type Model } from "../models/model.js";
import { modelsSchema, type Models } from "../models/models.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restapisModelsRequestUpdateModelSchema,
  type RestapisModelsRequestUpdateModel,
} from "../models/restapis-models-request-update-model.js";
import {
  restapisModelsRequestSchema,
  type RestapisModelsRequest,
} from "../models/restapis-models-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { updateModelResponseSchema, type UpdateModelResponse } from "../models/update-model-response.js";
import {
  v2ApisModelsRequestUpdateModelSchema,
  type V2ApisModelsRequestUpdateModel,
} from "../models/v2-apis-models-request-update-model.js";
import { v2ApisModelsRequestSchema, type V2ApisModelsRequest } from "../models/v2-apis-models-request.js";
import type { Servers } from "../servers.js";

export class ModelsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Model
   *
   * @remarks
   * Adds a new Model resource to an existing RestApi resource.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.CreateModelError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createModel(
    request: ModelsApi.CreateModelRequest,
    options?: RequestOptions,
  ): ApiPromise<Model, ModelsApi.CreateModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/models"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisModelsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: modelSchema },
        errorFactory: ModelsApi.CreateModelError,
      },
      options,
    );
  }

  /**
   * Create Model
   *
   * @remarks
   * Creates a Model for an API.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.CreateModelAmazonApiGatewayModelsApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createModelAmazonApiGatewayModelsApi(
    request: ModelsApi.CreateModelAmazonApiGatewayModelsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateModelResponse, ModelsApi.CreateModelAmazonApiGatewayModelsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/models"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisModelsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createModelResponseSchema },
        errorFactory: ModelsApi.CreateModelAmazonApiGatewayModelsApiError,
      },
      options,
    );
  }

  /**
   * Delete Model
   *
   * @remarks
   * Deletes a model.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.DeleteModelError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteModel(
    request: ModelsApi.DeleteModelRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ModelsApi.DeleteModelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/models/{modelName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "modelName", value: request.modelName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ModelsApi.DeleteModelError,
      },
      options,
    );
  }

  /**
   * Delete Model
   *
   * @remarks
   * Deletes a Model.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.DeleteModelAmazonApiGatewayModelsApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteModelAmazonApiGatewayModelsApi(
    request: ModelsApi.DeleteModelAmazonApiGatewayModelsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ModelsApi.DeleteModelAmazonApiGatewayModelsApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/models/{ModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "ModelId", value: request.modelId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ModelsApi.DeleteModelAmazonApiGatewayModelsApiError,
      },
      options,
    );
  }

  /**
   * Get Model
   *
   * @remarks
   * Describes an existing model defined for a RestApi resource.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.GetModelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModel(
    request: ModelsApi.GetModelRequest,
    options?: RequestOptions,
  ): ApiPromise<Model, ModelsApi.GetModelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/models/{modelName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "modelName", value: request.modelName, schema: s.string() },
        ],
        query: [{ name: "flatten", value: request.flatten, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: modelSchema },
        errorFactory: ModelsApi.GetModelError,
      },
      options,
    );
  }

  /**
   * Get Model
   *
   * @remarks
   * Gets a Model.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.GetModelAmazonApiGatewayModelsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelAmazonApiGatewayModelsApi(
    request: ModelsApi.GetModelAmazonApiGatewayModelsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetModelResponse, ModelsApi.GetModelAmazonApiGatewayModelsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/models/{ModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "ModelId", value: request.modelId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getModelResponseSchema },
        errorFactory: ModelsApi.GetModelAmazonApiGatewayModelsApiError,
      },
      options,
    );
  }

  /**
   * Get Models
   *
   * @remarks
   * Describes existing Models defined for a RestApi resource.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.GetModelsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModels(
    request: ModelsApi.GetModelsRequest,
    options?: RequestOptions,
  ): ApiPromise<Models, ModelsApi.GetModelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/models"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: modelsSchema },
        errorFactory: ModelsApi.GetModelsError,
      },
      options,
    );
  }

  /**
   * Get Models
   *
   * @remarks
   * Gets the Models for an API.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.GetModelsAmazonApiGatewayModelsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelsAmazonApiGatewayModelsApi(
    request: ModelsApi.GetModelsAmazonApiGatewayModelsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetModelsResponse, ModelsApi.GetModelsAmazonApiGatewayModelsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/models"),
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
        success: { kind: "json", schema: getModelsResponseSchema },
        errorFactory: ModelsApi.GetModelsAmazonApiGatewayModelsApiError,
      },
      options,
    );
  }

  /**
   * Update Model
   *
   * @remarks
   * Changes information about a model. The maximum size of the model is 400 KB.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.UpdateModelError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateModel(
    request: ModelsApi.UpdateModelRequest,
    options?: RequestOptions,
  ): ApiPromise<Model, ModelsApi.UpdateModelError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/models/{modelName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "modelName", value: request.modelName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisModelsRequestUpdateModelSchema)),
        },
      },
      {
        success: { kind: "json", schema: modelSchema },
        errorFactory: ModelsApi.UpdateModelError,
      },
      options,
    );
  }

  /**
   * Update Model
   *
   * @remarks
   * Updates a Model.
   *
   * @returns Success
   *
   * @throws {@link ModelsApi.UpdateModelAmazonApiGatewayModelsApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateModelAmazonApiGatewayModelsApi(
    request: ModelsApi.UpdateModelAmazonApiGatewayModelsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateModelResponse, ModelsApi.UpdateModelAmazonApiGatewayModelsApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/models/{ModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "ModelId", value: request.modelId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisModelsRequestUpdateModelSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateModelResponseSchema },
        errorFactory: ModelsApi.UpdateModelAmazonApiGatewayModelsApiError,
      },
      options,
    );
  }
}

export namespace ModelsApi {
  export type CreateModelRequest = {
    /** The RestApi identifier under which the Model will be created. */
    restApiId: string;
    body?: RestapisModelsRequest;
  };

  export class CreateModelError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelError> = [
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

  export type CreateModelAmazonApiGatewayModelsApiRequest = {
    /** The API identifier. */
    apiId: string;
    body?: V2ApisModelsRequest;
  };

  export class CreateModelAmazonApiGatewayModelsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelAmazonApiGatewayModelsApiError> = [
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

  export type DeleteModelRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The name of the model to delete. */
    modelName: string;
  };

  export class DeleteModelError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteModelError> = [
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

  export type DeleteModelAmazonApiGatewayModelsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The model ID. */
    modelId: string;
  };

  export class DeleteModelAmazonApiGatewayModelsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteModelAmazonApiGatewayModelsApiError> = [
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

  export type GetModelRequest = {
    /** The RestApi identifier under which the Model exists. */
    restApiId: string;
    /** The name of the model as an identifier. */
    modelName: string;
    /**
     * A query parameter of a Boolean value to resolve (true) all external model references and
     * returns a flattened model schema or not (false) The default is false.
     */
    flatten?: boolean;
  };

  export class GetModelError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelError> = [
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

  export type GetModelAmazonApiGatewayModelsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The model ID. */
    modelId: string;
  };

  export class GetModelAmazonApiGatewayModelsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelAmazonApiGatewayModelsApiError> = [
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

  export type GetModelsRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
  };

  export class GetModelsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelsError> = [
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

  export type GetModelsAmazonApiGatewayModelsApiRequest = {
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

  export class GetModelsAmazonApiGatewayModelsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelsAmazonApiGatewayModelsApiError> = [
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

  export type UpdateModelRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The name of the model to update. */
    modelName: string;
    body?: RestapisModelsRequestUpdateModel;
  };

  export class UpdateModelError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateModelError> = [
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

  export type UpdateModelAmazonApiGatewayModelsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The model ID. */
    modelId: string;
    body?: V2ApisModelsRequestUpdateModel;
  };

  export class UpdateModelAmazonApiGatewayModelsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateModelAmazonApiGatewayModelsApiError> = [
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
