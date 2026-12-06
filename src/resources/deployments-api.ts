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
import {
  createDeploymentResponseSchema,
  type CreateDeploymentResponse,
} from "../models/create-deployment-response.js";
import { deploymentSchema, type Deployment } from "../models/deployment.js";
import { deploymentsSchema, type Deployments } from "../models/deployments.js";
import {
  getDeploymentResponseSchema,
  type GetDeploymentResponse,
} from "../models/get-deployment-response.js";
import {
  getDeploymentsResponseSchema,
  type GetDeploymentsResponse,
} from "../models/get-deployments-response.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restapisDeploymentsRequestUpdateDeploymentSchema,
  type RestapisDeploymentsRequestUpdateDeployment,
} from "../models/restapis-deployments-request-update-deployment.js";
import {
  restapisDeploymentsRequestSchema,
  type RestapisDeploymentsRequest,
} from "../models/restapis-deployments-request.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateDeploymentResponseSchema,
  type UpdateDeploymentResponse,
} from "../models/update-deployment-response.js";
import {
  v2ApisDeploymentsRequestUpdateDeploymentSchema,
  type V2ApisDeploymentsRequestUpdateDeployment,
} from "../models/v2-apis-deployments-request-update-deployment.js";
import {
  v2ApisDeploymentsRequestSchema,
  type V2ApisDeploymentsRequest,
} from "../models/v2-apis-deployments-request.js";
import type { Servers } from "../servers.js";

export class DeploymentsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Deployment
   *
   * @remarks
   * Creates a Deployment resource, which makes a specified RestApi callable over the internet.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.CreateDeploymentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDeployment(
    request: DeploymentsApi.CreateDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<Deployment, DeploymentsApi.CreateDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/deployments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisDeploymentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deploymentSchema },
        errorFactory: DeploymentsApi.CreateDeploymentError,
      },
      options,
    );
  }

  /**
   * Create Deployment
   *
   * @remarks
   * Creates a Deployment for an API.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDeploymentAmazonApiGatewayDeploymentsApi(
    request: DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateDeploymentResponse,
    DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/deployments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisDeploymentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDeploymentResponseSchema },
        errorFactory: DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError,
      },
      options,
    );
  }

  /**
   * Delete Deployment
   *
   * @remarks
   * Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage
   * resources associated with it.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.DeleteDeploymentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDeployment(
    request: DeploymentsApi.DeleteDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<string, DeploymentsApi.DeleteDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/deployments/{deploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "deploymentId", value: request.deploymentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: DeploymentsApi.DeleteDeploymentError,
      },
      options,
    );
  }

  /**
   * Delete Deployment
   *
   * @remarks
   * Deletes a Deployment.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDeploymentAmazonApiGatewayDeploymentsApi(
    request: DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<string, DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/deployments/{DeploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "DeploymentId", value: request.deploymentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError,
      },
      options,
    );
  }

  /**
   * Get Deployment
   *
   * @remarks
   * Gets information about a Deployment resource.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.GetDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDeployment(
    request: DeploymentsApi.GetDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<Deployment, DeploymentsApi.GetDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/deployments/{deploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "deploymentId", value: request.deploymentId, schema: s.string() },
        ],
        query: [{ name: "embed", value: request.embed, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deploymentSchema },
        errorFactory: DeploymentsApi.GetDeploymentError,
      },
      options,
    );
  }

  /**
   * Get Deployment
   *
   * @remarks
   * Gets a Deployment.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDeploymentAmazonApiGatewayDeploymentsApi(
    request: DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDeploymentResponse, DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/deployments/{DeploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "DeploymentId", value: request.deploymentId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDeploymentResponseSchema },
        errorFactory: DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError,
      },
      options,
    );
  }

  /**
   * Get Deployments
   *
   * @remarks
   * Gets information about a Deployments collection.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.GetDeploymentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDeployments(
    request: DeploymentsApi.GetDeploymentsRequest,
    options?: RequestOptions,
  ): ApiPromise<Deployments, DeploymentsApi.GetDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/deployments"),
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
        success: { kind: "json", schema: deploymentsSchema },
        errorFactory: DeploymentsApi.GetDeploymentsError,
      },
      options,
    );
  }

  /**
   * Get Deployments
   *
   * @remarks
   * Gets the Deployments for an API.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDeploymentsAmazonApiGatewayDeploymentsApi(
    request: DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDeploymentsResponse, DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/deployments"),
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
        success: { kind: "json", schema: getDeploymentsResponseSchema },
        errorFactory: DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError,
      },
      options,
    );
  }

  /**
   * Update Deployment
   *
   * @remarks
   * Changes information about a Deployment resource.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.UpdateDeploymentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDeployment(
    request: DeploymentsApi.UpdateDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<Deployment, DeploymentsApi.UpdateDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/deployments/{deploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "deploymentId", value: request.deploymentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisDeploymentsRequestUpdateDeploymentSchema)),
        },
      },
      {
        success: { kind: "json", schema: deploymentSchema },
        errorFactory: DeploymentsApi.UpdateDeploymentError,
      },
      options,
    );
  }

  /**
   * Update Deployment
   *
   * @remarks
   * Updates a Deployment.
   *
   * @returns Success
   *
   * @throws {@link DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDeploymentAmazonApiGatewayDeploymentsApi(
    request: DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateDeploymentResponse,
    DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/deployments/{DeploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "DeploymentId", value: request.deploymentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ApisDeploymentsRequestUpdateDeploymentSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDeploymentResponseSchema },
        errorFactory: DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError,
      },
      options,
    );
  }
}

export namespace DeploymentsApi {
  export type CreateDeploymentRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    body?: RestapisDeploymentsRequest;
  };

  export class CreateDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreateDeploymentAmazonApiGatewayDeploymentsApiRequest = {
    /** The API identifier. */
    apiId: string;
    body?: V2ApisDeploymentsRequest;
  };

  export class CreateDeploymentAmazonApiGatewayDeploymentsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeploymentAmazonApiGatewayDeploymentsApiError> = [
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

  export type DeleteDeploymentRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the Deployment resource to delete. */
    deploymentId: string;
  };

  export class DeleteDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeploymentError> = [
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

  export type DeleteDeploymentAmazonApiGatewayDeploymentsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The deployment ID. */
    deploymentId: string;
  };

  export class DeleteDeploymentAmazonApiGatewayDeploymentsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeploymentAmazonApiGatewayDeploymentsApiError> = [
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

  export type GetDeploymentRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the Deployment resource to get information about. */
    deploymentId: string;
    /**
     * A query parameter to retrieve the specified embedded resources of the returned Deployment
     * resource in the response. In a REST API call, this embed parameter value is a list of
     * comma-separated strings, as in GET
     * /restapis/{restapi_id}/deployments/{deployment_id}?embed=var1,var2. The SDK and other
     * platform-dependent libraries might use a different format for the list. Currently, this
     * request supports only retrieval of the embedded API summary this way. Hence, the parameter
     * value must be a single-valued list containing only the "apisummary" string. For example, GET
     * /restapis/{restapi_id}/deployme
     */
    embed?: string[];
  };

  export class GetDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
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

  export type GetDeploymentAmazonApiGatewayDeploymentsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The deployment ID. */
    deploymentId: string;
  };

  export class GetDeploymentAmazonApiGatewayDeploymentsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeploymentAmazonApiGatewayDeploymentsApiError> = [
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

  export type GetDeploymentsRequest = {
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

  export class GetDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeploymentsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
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

  export type GetDeploymentsAmazonApiGatewayDeploymentsApiRequest = {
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

  export class GetDeploymentsAmazonApiGatewayDeploymentsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeploymentsAmazonApiGatewayDeploymentsApiError> = [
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

  export type UpdateDeploymentRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The replacement identifier for the Deployment resource to change information about. */
    deploymentId: string;
    body?: RestapisDeploymentsRequestUpdateDeployment;
  };

  export class UpdateDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateDeploymentAmazonApiGatewayDeploymentsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The deployment ID. */
    deploymentId: string;
    body?: V2ApisDeploymentsRequestUpdateDeployment;
  };

  export class UpdateDeploymentAmazonApiGatewayDeploymentsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDeploymentAmazonApiGatewayDeploymentsApiError> = [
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
