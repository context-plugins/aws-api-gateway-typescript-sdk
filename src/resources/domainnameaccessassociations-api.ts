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
  domainNameAccessAssociationSchema,
  type DomainNameAccessAssociation,
} from "../models/domain-name-access-association.js";
import {
  domainNameAccessAssociationsSchema,
  type DomainNameAccessAssociations,
} from "../models/domain-name-access-associations.js";
import {
  domainnameaccessassociationsRequestSchema,
  type DomainnameaccessassociationsRequest,
} from "../models/domainnameaccessassociations-request.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { resourceOwnerSchema, type ResourceOwner } from "../models/resource-owner.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class DomainnameaccessassociationsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain Name Access Association
   *
   * @remarks
   * Creates a domain name access association resource between an access association source and a
   * private custom domain name.
   *
   * @returns Success
   *
   * @throws {@link DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainNameAccessAssociation(
    request: DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DomainNameAccessAssociation,
    DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/domainnameaccessassociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainnameaccessassociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: domainNameAccessAssociationSchema },
        errorFactory: DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Domain Name Access Association
   *
   * @remarks
   * Deletes the DomainNameAccessAssociation resource. Only the AWS account that created the
   * DomainNameAccessAssociation resource can delete it. To stop an access association source in
   * another AWS account from accessing your private custom domain name, use the
   * RejectDomainNameAccessAssociation operation.
   *
   * @returns Success
   *
   * @throws {@link DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainNameAccessAssociation(
    request: DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/domainnameaccessassociations/{domainNameAccessAssociationArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "domainNameAccessAssociationArn",
            value: request.domainNameAccessAssociationArn,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError,
      },
      options,
    );
  }

  /**
   * Get Domain Name Access Associations
   *
   * @remarks
   * Represents a collection on DomainNameAccessAssociations resources.
   *
   * @returns Success
   *
   * @throws {@link DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainNameAccessAssociations(
    request: DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DomainNameAccessAssociations,
    DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainnameaccessassociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          {
            name: "resourceOwner",
            value: request.resourceOwner,
            schema: s.optional(s.lazy(() => resourceOwnerSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: domainNameAccessAssociationsSchema },
        errorFactory: DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError,
      },
      options,
    );
  }
}

export namespace DomainnameaccessassociationsApi {
  export type CreateDomainNameAccessAssociationRequest = {
    body?: DomainnameaccessassociationsRequest;
  };

  export class CreateDomainNameAccessAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainNameAccessAssociationError> = [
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

  export type DeleteDomainNameAccessAssociationRequest = {
    /** The ARN of the domain name access association resource. */
    domainNameAccessAssociationArn: string;
  };

  export class DeleteDomainNameAccessAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainNameAccessAssociationError> = [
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

  export type GetDomainNameAccessAssociationsRequest = {
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
    /**
     * The owner of the domain name access association. Use SELF to only list the domain name access
     * associations owned by your own account. Use OTHER_ACCOUNTS to list the domain name access
     * associations with your private custom domain names that are owned by other AWS accounts.
     */
    resourceOwner?: ResourceOwner;
  };

  export class GetDomainNameAccessAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainNameAccessAssociationsError> = [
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
