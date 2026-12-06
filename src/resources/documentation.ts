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
import { documentationPartIdsSchema, type DocumentationPartIds } from "../models/documentation-part-ids.js";
import { documentationPartSchema, type DocumentationPart } from "../models/documentation-part.js";
import { documentationPartsSchema, type DocumentationParts } from "../models/documentation-parts.js";
import { documentationVersionSchema, type DocumentationVersion } from "../models/documentation-version.js";
import { documentationVersionsSchema, type DocumentationVersions } from "../models/documentation-versions.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { locationStatusSchema, type LocationStatus } from "../models/location-status.js";
import { modeSchema, type Mode } from "../models/mode.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restapisDocumentationPartsRequestUpdateDocumentationPartSchema,
  type RestapisDocumentationPartsRequestUpdateDocumentationPart,
} from "../models/restapis-documentation-parts-request-update-documentation-part.js";
import {
  restapisDocumentationPartsRequestSchema,
  type RestapisDocumentationPartsRequest,
} from "../models/restapis-documentation-parts-request.js";
import {
  restapisDocumentationVersionsRequestUpdateDocumentationVersionSchema,
  type RestapisDocumentationVersionsRequestUpdateDocumentationVersion,
} from "../models/restapis-documentation-versions-request-update-documentation-version.js";
import {
  restapisDocumentationVersionsRequestSchema,
  type RestapisDocumentationVersionsRequest,
} from "../models/restapis-documentation-versions-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  typeGetDocumentationPartsSchema,
  type TypeGetDocumentationParts,
} from "../models/type-get-documentation-parts.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Documentation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Documentation Part
   *
   * @remarks
   * Creates a documentation part.
   *
   * @returns Success
   *
   * @throws {@link Documentation.CreateDocumentationPartError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDocumentationPart(
    request: Documentation.CreateDocumentationPartRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationPart, Documentation.CreateDocumentationPartError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/documentation/parts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisDocumentationPartsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: documentationPartSchema },
        errorFactory: Documentation.CreateDocumentationPartError,
      },
      options,
    );
  }

  /**
   * Create Documentation Version
   *
   * @remarks
   * Creates a documentation version
   *
   * @returns Success
   *
   * @throws {@link Documentation.CreateDocumentationVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDocumentationVersion(
    request: Documentation.CreateDocumentationVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationVersion, Documentation.CreateDocumentationVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/documentation/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisDocumentationVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: documentationVersionSchema },
        errorFactory: Documentation.CreateDocumentationVersionError,
      },
      options,
    );
  }

  /**
   * Delete Documentation Part
   *
   * @remarks
   * Deletes a documentation part
   *
   * @returns Success
   *
   * @throws {@link Documentation.DeleteDocumentationPartError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDocumentationPart(
    request: Documentation.DeleteDocumentationPartRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Documentation.DeleteDocumentationPartError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/documentation/parts/{documentationPartId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "documentationPartId", value: request.documentationPartId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Documentation.DeleteDocumentationPartError,
      },
      options,
    );
  }

  /**
   * Delete Documentation Version
   *
   * @remarks
   * Deletes a documentation version.
   *
   * @returns Success
   *
   * @throws {@link Documentation.DeleteDocumentationVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDocumentationVersion(
    request: Documentation.DeleteDocumentationVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Documentation.DeleteDocumentationVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/documentation/versions/{documentationVersion}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "documentationVersion", value: request.documentationVersion, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Documentation.DeleteDocumentationVersionError,
      },
      options,
    );
  }

  /**
   * Get Documentation Part
   *
   * @remarks
   * Gets a documentation part.
   *
   * @returns Success
   *
   * @throws {@link Documentation.GetDocumentationPartError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDocumentationPart(
    request: Documentation.GetDocumentationPartRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationPart, Documentation.GetDocumentationPartError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/documentation/parts/{documentationPartId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "documentationPartId", value: request.documentationPartId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: documentationPartSchema },
        errorFactory: Documentation.GetDocumentationPartError,
      },
      options,
    );
  }

  /**
   * Get Documentation Parts
   *
   * @remarks
   * Gets documentation parts.
   *
   * @returns Success
   *
   * @throws {@link Documentation.GetDocumentationPartsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDocumentationParts(
    request: Documentation.GetDocumentationPartsRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationParts, Documentation.GetDocumentationPartsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/documentation/parts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => typeGetDocumentationPartsSchema)),
          },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "path", value: request.path, schema: s.optional(s.string()) },
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          {
            name: "locationStatus",
            value: request.locationStatus,
            schema: s.optional(s.lazy(() => locationStatusSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: documentationPartsSchema },
        errorFactory: Documentation.GetDocumentationPartsError,
      },
      options,
    );
  }

  /**
   * Get Documentation Version
   *
   * @remarks
   * Gets a documentation version.
   *
   * @returns Success
   *
   * @throws {@link Documentation.GetDocumentationVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDocumentationVersion(
    request: Documentation.GetDocumentationVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationVersion, Documentation.GetDocumentationVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/documentation/versions/{documentationVersion}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "documentationVersion", value: request.documentationVersion, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: documentationVersionSchema },
        errorFactory: Documentation.GetDocumentationVersionError,
      },
      options,
    );
  }

  /**
   * Get Documentation Versions
   *
   * @remarks
   * Gets documentation versions.
   *
   * @returns Success
   *
   * @throws {@link Documentation.GetDocumentationVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDocumentationVersions(
    request: Documentation.GetDocumentationVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationVersions, Documentation.GetDocumentationVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/documentation/versions"),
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
        success: { kind: "json", schema: documentationVersionsSchema },
        errorFactory: Documentation.GetDocumentationVersionsError,
      },
      options,
    );
  }

  /**
   * Import Documentation Parts
   *
   * @remarks
   * Imports documentation parts
   *
   * @returns Success
   *
   * @throws {@link Documentation.ImportDocumentationPartsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importDocumentationParts(
    request: Documentation.ImportDocumentationPartsRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationPartIds, Documentation.ImportDocumentationPartsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/documentation/parts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "restApiId", value: request.restApiId, schema: s.string() }],
        query: [
          { name: "mode", value: request.mode, schema: s.optional(s.lazy(() => modeSchema)) },
          { name: "failonwarnings", value: request.failonwarnings, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: documentationPartIdsSchema },
        errorFactory: Documentation.ImportDocumentationPartsError,
      },
      options,
    );
  }

  /**
   * Update Documentation Part
   *
   * @remarks
   * Updates a documentation part.
   *
   * @returns Success
   *
   * @throws {@link Documentation.UpdateDocumentationPartError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDocumentationPart(
    request: Documentation.UpdateDocumentationPartRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationPart, Documentation.UpdateDocumentationPartError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/documentation/parts/{documentationPartId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "documentationPartId", value: request.documentationPartId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restapisDocumentationPartsRequestUpdateDocumentationPartSchema)),
        },
      },
      {
        success: { kind: "json", schema: documentationPartSchema },
        errorFactory: Documentation.UpdateDocumentationPartError,
      },
      options,
    );
  }

  /**
   * Update Documentation Version
   *
   * @remarks
   * Updates a documentation version.
   *
   * @returns Success
   *
   * @throws {@link Documentation.UpdateDocumentationVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDocumentationVersion(
    request: Documentation.UpdateDocumentationVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<DocumentationVersion, Documentation.UpdateDocumentationVersionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/restapis/{restApiId}/documentation/versions/{documentationVersion}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "documentationVersion", value: request.documentationVersion, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => restapisDocumentationVersionsRequestUpdateDocumentationVersionSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: documentationVersionSchema },
        errorFactory: Documentation.UpdateDocumentationVersionError,
      },
      options,
    );
  }
}

export namespace Documentation {
  export type CreateDocumentationPartRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    body?: RestapisDocumentationPartsRequest;
  };

  export class CreateDocumentationPartError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDocumentationPartError> = [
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

  export type CreateDocumentationVersionRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    body?: RestapisDocumentationVersionsRequest;
  };

  export class CreateDocumentationVersionError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDocumentationVersionError> = [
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

  export type DeleteDocumentationPartRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the to-be-deleted documentation part. */
    documentationPartId: string;
  };

  export class DeleteDocumentationPartError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDocumentationPartError> = [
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

  export type DeleteDocumentationVersionRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The version identifier of a to-be-deleted documentation snapshot. */
    documentationVersion: string;
  };

  export class DeleteDocumentationVersionError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDocumentationVersionError> = [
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

  export type GetDocumentationPartRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The string identifier of the associated RestApi. */
    documentationPartId: string;
  };

  export class GetDocumentationPartError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDocumentationPartError> = [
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

  export type GetDocumentationPartsRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The type of API entities of the to-be-retrieved documentation parts. */
    type?: TypeGetDocumentationParts;
    /** The name of API entities of the to-be-retrieved documentation parts. */
    name?: string;
    /** The path of API entities of the to-be-retrieved documentation parts. */
    path?: string;
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
    /**
     * The status of the API documentation parts to retrieve. Valid values are DOCUMENTED for
     * retrieving DocumentationPart resources with content and UNDOCUMENTED for DocumentationPart
     * resources without content.
     */
    locationStatus?: LocationStatus;
  };

  export class GetDocumentationPartsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDocumentationPartsError> = [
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

  export type GetDocumentationVersionRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The version identifier of the to-be-retrieved documentation snapshot. */
    documentationVersion: string;
  };

  export class GetDocumentationVersionError extends ApiError {
    declare readonly payload:
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDocumentationVersionError> = [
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

  export type GetDocumentationVersionsRequest = {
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

  export class GetDocumentationVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDocumentationVersionsError> = [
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

  export type ImportDocumentationPartsRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /**
     * A query parameter to indicate whether to overwrite (overwrite) any existing
     * DocumentationParts definition or to merge (merge) the new definition into the existing one.
     * The default value is merge.
     */
    mode?: Mode;
    /**
     * A query parameter to specify whether to rollback the documentation importation (true) or not
     * (false) when a warning is encountered. The default value is false.
     */
    failonwarnings?: boolean;
    body?: string;
  };

  export class ImportDocumentationPartsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportDocumentationPartsError> = [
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

  export type UpdateDocumentationPartRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The identifier of the to-be-updated documentation part. */
    documentationPartId: string;
    body?: RestapisDocumentationPartsRequestUpdateDocumentationPart;
  };

  export class UpdateDocumentationPartError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDocumentationPartError> = [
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

  export type UpdateDocumentationVersionRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The version identifier of the to-be-updated documentation version. */
    documentationVersion: string;
    body?: RestapisDocumentationVersionsRequestUpdateDocumentationVersion;
  };

  export class UpdateDocumentationVersionError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDocumentationVersionError> = [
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
