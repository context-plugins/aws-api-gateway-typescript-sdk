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
import { methodSchema, type Method } from "../models/method.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restapisResourcesMethodsHttpMethodRequestTestInvokeMethodSchema,
  type RestapisResourcesMethodsHttpMethodRequestTestInvokeMethod,
} from "../models/restapis-resources-methods-http-method-request-test-invoke-method.js";
import {
  restapisResourcesMethodsHttpMethodRequestUpdateMethodSchema,
  type RestapisResourcesMethodsHttpMethodRequestUpdateMethod,
} from "../models/restapis-resources-methods-http-method-request-update-method.js";
import {
  restapisResourcesMethodsHttpMethodRequestSchema,
  type RestapisResourcesMethodsHttpMethodRequest,
} from "../models/restapis-resources-methods-http-method-request.js";
import {
  testInvokeMethodResponseSchema,
  type TestInvokeMethodResponse,
} from "../models/test-invoke-method-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Methods {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Method
   *
   * @remarks
   * Deletes an existing Method resource.
   *
   * @returns Success
   *
   * @throws {@link Methods.DeleteMethodError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMethod(
    request: Methods.DeleteMethodRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Methods.DeleteMethodError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Methods.DeleteMethodError,
      },
      options,
    );
  }

  /**
   * Get Method
   *
   * @remarks
   * Describe an existing Method resource.
   *
   * @returns Success
   *
   * @throws {@link Methods.GetMethodError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMethod(
    request: Methods.GetMethodRequest,
    options?: RequestOptions,
  ): ApiPromise<Method, Methods.GetMethodError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: methodSchema },
        errorFactory: Methods.GetMethodError,
      },
      options,
    );
  }

  /**
   * Put Method
   *
   * @remarks
   * Add a method to an existing Resource resource.
   *
   * @returns Success
   *
   * @throws {@link Methods.PutMethodError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putMethod(
    request: Methods.PutMethodRequest,
    options?: RequestOptions,
  ): ApiPromise<Method, Methods.PutMethodError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisResourcesMethodsHttpMethodRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: methodSchema },
        errorFactory: Methods.PutMethodError,
      },
      options,
    );
  }

  /**
   * Test Invoke Method
   *
   * @remarks
   * Simulate the invocation of a Method in your RestApi with headers, parameters, and an incoming
   * request body.
   *
   * @returns Success
   *
   * @throws {@link Methods.TestInvokeMethodError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  testInvokeMethod(
    request: Methods.TestInvokeMethodRequest,
    options?: RequestOptions,
  ): ApiPromise<TestInvokeMethodResponse, Methods.TestInvokeMethodError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisResourcesMethodsHttpMethodRequestTestInvokeMethodSchema)),
        },
      },
      {
        success: { kind: "json", schema: testInvokeMethodResponseSchema },
        errorFactory: Methods.TestInvokeMethodError,
      },
      options,
    );
  }

  /**
   * Update Method
   *
   * @remarks
   * Updates an existing Method resource.
   *
   * @returns Success
   *
   * @throws {@link Methods.UpdateMethodError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMethod(
    request: Methods.UpdateMethodRequest,
    options?: RequestOptions,
  ): ApiPromise<Method, Methods.UpdateMethodError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "httpMethod", value: request.httpMethod, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisResourcesMethodsHttpMethodRequestUpdateMethodSchema)),
        },
      },
      {
        success: { kind: "json", schema: methodSchema },
        errorFactory: Methods.UpdateMethodError,
      },
      options,
    );
  }
}

export namespace Methods {
  export type DeleteMethodRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The Resource identifier for the Method resource. */
    resourceId: string;
    /** The HTTP verb of the Method resource. */
    httpMethod: string;
  };

  export class DeleteMethodError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMethodError> = [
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

  export type GetMethodRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The Resource identifier for the Method resource. */
    resourceId: string;
    /** Specifies the method request's HTTP method type. */
    httpMethod: string;
  };

  export class GetMethodError extends ApiError {
    declare readonly payload:
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMethodError> = [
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

  export type PutMethodRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The Resource identifier for the new Method resource. */
    resourceId: string;
    /** Specifies the method request's HTTP method type. */
    httpMethod: string;
    body?: RestapisResourcesMethodsHttpMethodRequest;
  };

  export class PutMethodError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutMethodError> = [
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

  export type TestInvokeMethodRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** Specifies a test invoke method request's resource ID. */
    resourceId: string;
    /** Specifies a test invoke method request's HTTP method. */
    httpMethod: string;
    body?: RestapisResourcesMethodsHttpMethodRequestTestInvokeMethod;
  };

  export class TestInvokeMethodError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestInvokeMethodError> = [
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

  export type UpdateMethodRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The Resource identifier for the Method resource. */
    resourceId: string;
    /** The HTTP verb of the Method resource. */
    httpMethod: string;
    body?: RestapisResourcesMethodsHttpMethodRequestUpdateMethod;
  };

  export class UpdateMethodError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMethodError> = [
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
}
