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
import {
  createRoutingRuleResponseSchema,
  type CreateRoutingRuleResponse,
} from "../models/create-routing-rule-response.js";
import {
  getRoutingRuleResponseSchema,
  type GetRoutingRuleResponse,
} from "../models/get-routing-rule-response.js";
import {
  listRoutingRulesResponseSchema,
  type ListRoutingRulesResponse,
} from "../models/list-routing-rules-response.js";
import {
  putRoutingRuleResponseSchema,
  type PutRoutingRuleResponse,
} from "../models/put-routing-rule-response.js";
import {
  v2DomainnamesRoutingrulesRequestPutRoutingRuleSchema,
  type V2DomainnamesRoutingrulesRequestPutRoutingRule,
} from "../models/v2-domainnames-routingrules-request-put-routing-rule.js";
import {
  v2DomainnamesRoutingrulesRequestSchema,
  type V2DomainnamesRoutingrulesRequest,
} from "../models/v2-domainnames-routingrules-request.js";
import type { Servers } from "../servers.js";

export class Routingrules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Routing Rule
   *
   * @remarks
   * Creates a RoutingRule.
   *
   * @returns Success
   *
   * @throws {@link Routingrules.CreateRoutingRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRoutingRule(
    request: Routingrules.CreateRoutingRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRoutingRuleResponse, Routingrules.CreateRoutingRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/routingrules"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainnamesRoutingrulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRoutingRuleResponseSchema },
        errorFactory: Routingrules.CreateRoutingRuleError,
      },
      options,
    );
  }

  /**
   * Delete Routing Rule
   *
   * @remarks
   * Deletes a routing rule.
   *
   * @returns Success
   *
   * @throws {@link Routingrules.DeleteRoutingRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRoutingRule(
    request: Routingrules.DeleteRoutingRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Routingrules.DeleteRoutingRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/routingrules/{RoutingRuleId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RoutingRuleId", value: request.routingRuleId, schema: s.string() },
        ],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Routingrules.DeleteRoutingRuleError,
      },
      options,
    );
  }

  /**
   * Get Routing Rule
   *
   * @remarks
   * Gets a routing rule.
   *
   * @returns Success
   *
   * @throws {@link Routingrules.GetRoutingRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRoutingRule(
    request: Routingrules.GetRoutingRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRoutingRuleResponse, Routingrules.GetRoutingRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/routingrules/{RoutingRuleId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RoutingRuleId", value: request.routingRuleId, schema: s.string() },
        ],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRoutingRuleResponseSchema },
        errorFactory: Routingrules.GetRoutingRuleError,
      },
      options,
    );
  }

  /**
   * List Routing Rules
   *
   * @remarks
   * Lists routing rules.
   *
   * @returns Success
   *
   * @throws {@link Routingrules.ListRoutingRulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRoutingRules(
    request: Routingrules.ListRoutingRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRoutingRulesResponse, Routingrules.ListRoutingRulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/routingrules"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRoutingRulesResponseSchema },
        errorFactory: Routingrules.ListRoutingRulesError,
      },
      options,
    );
  }

  /**
   * Put Routing Rule
   *
   * @remarks
   * Updates a routing rule.
   *
   * @returns Success
   *
   * @throws {@link Routingrules.PutRoutingRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRoutingRule(
    request: Routingrules.PutRoutingRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<PutRoutingRuleResponse, Routingrules.PutRoutingRuleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/domainnames/{DomainName}/routingrules/{RoutingRuleId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RoutingRuleId", value: request.routingRuleId, schema: s.string() },
        ],
        query: [{ name: "domainNameId", value: request.domainNameId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainnamesRoutingrulesRequestPutRoutingRuleSchema)),
        },
      },
      {
        success: { kind: "json", schema: putRoutingRuleResponseSchema },
        errorFactory: Routingrules.PutRoutingRuleError,
      },
      options,
    );
  }
}

export namespace Routingrules {
  export type CreateRoutingRuleRequest = {
    /** The domain name. */
    domainName: string;
    /** The domain name ID. */
    domainNameId?: string;
    body?: V2DomainnamesRoutingrulesRequest;
  };

  export class CreateRoutingRuleError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRoutingRuleError> = [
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

  export type DeleteRoutingRuleRequest = {
    /** The domain name. */
    domainName: string;
    /** The routing rule ID. */
    routingRuleId: string;
    /** The domain name ID. */
    domainNameId?: string;
  };

  export class DeleteRoutingRuleError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRoutingRuleError> = [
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

  export type GetRoutingRuleRequest = {
    /** The domain name. */
    domainName: string;
    /** The routing rule ID. */
    routingRuleId: string;
    /** The domain name ID. */
    domainNameId?: string;
  };

  export class GetRoutingRuleError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoutingRuleError> = [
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

  export type ListRoutingRulesRequest = {
    /** The domain name. */
    domainName: string;
    /** The domain name ID. */
    domainNameId?: string;
    /** The maximum number of elements to be returned for this resource. */
    maxResults?: number;
    /**
     * The next page of elements from this collection. Not valid for the last element of the
     * collection.
     */
    nextToken?: string;
  };

  export class ListRoutingRulesError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRoutingRulesError> = [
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

  export type PutRoutingRuleRequest = {
    /** The domain name. */
    domainName: string;
    /** The routing rule ID. */
    routingRuleId: string;
    /** The domain name ID. */
    domainNameId?: string;
    body?: V2DomainnamesRoutingrulesRequestPutRoutingRule;
  };

  export class PutRoutingRuleError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRoutingRuleError> = [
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
