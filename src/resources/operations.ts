import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { accountRequestSchema, type AccountRequest } from "../models/account-request.js";
import { accountSchema, type Account } from "../models/account.js";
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
import { exportApiResponseSchema, type ExportApiResponse } from "../models/export-api-response.js";
import { exportResponseSchema, type ExportResponse } from "../models/export-response.js";
import {
  getModelTemplateResponseSchema,
  type GetModelTemplateResponse,
} from "../models/get-model-template-response.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { sdkResponseSchema, type SdkResponse } from "../models/sdk-response.js";
import { sdkTypeSchema, type SdkType } from "../models/sdk-type.js";
import { sdkTypesSchema, type SdkTypes } from "../models/sdk-types.js";
import { templateSchema, type Template } from "../models/template.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { usageSchema, type Usage } from "../models/usage.js";
import {
  usageplansKeysUsageRequestSchema,
  type UsageplansKeysUsageRequest,
} from "../models/usageplans-keys-usage-request.js";
import {
  v2PortalsPublishRequestSchema,
  type V2PortalsPublishRequest,
} from "../models/v2-portals-publish-request.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Access Log Settings
   *
   * @remarks
   * Deletes the AccessLogSettings for a Stage. To disable access logging for a Stage, delete its
   * AccessLogSettings.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteAccessLogSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessLogSettings(
    request: Operations.DeleteAccessLogSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteAccessLogSettingsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/stages/{StageName}/accesslogsettings"),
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
        errorFactory: Operations.DeleteAccessLogSettingsError,
      },
      options,
    );
  }

  /**
   * Delete Cors Configuration
   *
   * @remarks
   * Deletes a CORS configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteCorsConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCorsConfiguration(
    request: Operations.DeleteCorsConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteCorsConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/cors"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApiId", value: request.apiId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteCorsConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Route Request Parameter
   *
   * @remarks
   * Deletes a route request parameter. Supported only for WebSocket APIs.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteRouteRequestParameterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRouteRequestParameter(
    request: Operations.DeleteRouteRequestParameterRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteRouteRequestParameterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/apis/{ApiId}/routes/{RouteId}/requestparameters/{RequestParameterKey}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "RequestParameterKey", value: request.requestParameterKey, schema: s.string() },
          { name: "RouteId", value: request.routeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteRouteRequestParameterError,
      },
      options,
    );
  }

  /**
   * Delete Route Settings
   *
   * @remarks
   * Deletes the RouteSettings for a stage.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteRouteSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRouteSettings(
    request: Operations.DeleteRouteSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteRouteSettingsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/stages/{StageName}/routesettings/{RouteKey}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "RouteKey", value: request.routeKey, schema: s.string() },
          { name: "StageName", value: request.stageName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteRouteSettingsError,
      },
      options,
    );
  }

  /**
   * Disable Portal
   *
   * @remarks
   * Deletes the publication of a portal portal.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisablePortalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disablePortal(
    request: Operations.DisablePortalRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisablePortalError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/portals/{PortalId}/publish"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalId", value: request.portalId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisablePortalError,
      },
      options,
    );
  }

  /**
   * Export Api
   *
   * @returns Success
   *
   * @throws {@link Operations.ExportApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportApi(
    request: Operations.ExportApiRequest,
    options?: RequestOptions,
  ): ApiPromise<ExportApiResponse, Operations.ExportApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/exports/{Specification}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ApiId", value: request.apiId, schema: s.string() },
          { name: "Specification", value: request.specification, schema: s.string() },
        ],
        query: [
          { name: "outputType", value: request.outputType, schema: s.string() },
          { name: "exportVersion", value: request.exportVersion, schema: s.optional(s.string()) },
          { name: "includeExtensions", value: request.includeExtensions, schema: s.optional(s.boolean()) },
          { name: "stageName", value: request.stageName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: exportApiResponseSchema },
        errorFactory: Operations.ExportApiError,
      },
      options,
    );
  }

  /**
   * Get Account
   *
   * @remarks
   * Gets information about the current Account resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccount(options?: RequestOptions): ApiPromise<Account, Operations.GetAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/account"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountSchema },
        errorFactory: Operations.GetAccountError,
      },
      options,
    );
  }

  /**
   * Get Export
   *
   * @remarks
   * Exports a deployed version of a RestApi in a specified format.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetExportError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getExport(
    request: Operations.GetExportRequest,
    options?: RequestOptions,
  ): ApiPromise<ExportResponse, Operations.GetExportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/stages/{stageName}/exports/{exportType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "stageName", value: request.stageName, schema: s.string() },
          { name: "exportType", value: request.exportType, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Accept", value: request.accept, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: exportResponseSchema },
        errorFactory: Operations.GetExportError,
      },
      options,
    );
  }

  /**
   * Get Model Template
   *
   * @remarks
   * Generates a sample mapping template that can be used to transform a payload into the structure
   * of a model.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetModelTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelTemplate(
    request: Operations.GetModelTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Template, Operations.GetModelTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/models/{modelName}/default_template"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "modelName", value: request.modelName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: templateSchema },
        errorFactory: Operations.GetModelTemplateError,
      },
      options,
    );
  }

  /**
   * Get Model Template
   *
   * @remarks
   * Gets a model template.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetModelTemplateAmazonApiGatewayOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelTemplateAmazonApiGatewayOperationsApi(
    request: Operations.GetModelTemplateAmazonApiGatewayOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetModelTemplateResponse, Operations.GetModelTemplateAmazonApiGatewayOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/apis/{ApiId}/models/{ModelId}/template"),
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
        success: { kind: "json", schema: getModelTemplateResponseSchema },
        errorFactory: Operations.GetModelTemplateAmazonApiGatewayOperationsApiError,
      },
      options,
    );
  }

  /**
   * Get Sdk
   *
   * @remarks
   * Generates a client SDK for a RestApi and Stage.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSdkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSdk(
    request: Operations.GetSdkRequest,
    options?: RequestOptions,
  ): ApiPromise<SdkResponse, Operations.GetSdkError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/restapis/{restApiId}/stages/{stageName}/sdks/{sdkType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "restApiId", value: request.restApiId, schema: s.string() },
          { name: "stageName", value: request.stageName, schema: s.string() },
          { name: "sdkType", value: request.sdkType, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: sdkResponseSchema },
        errorFactory: Operations.GetSdkError,
      },
      options,
    );
  }

  /**
   * Get Sdk Type
   *
   * @remarks
   * Gets an SDK type.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSdkTypeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSdkType(
    request: Operations.GetSdkTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<SdkType, Operations.GetSdkTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sdktypes/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: sdkTypeSchema },
        errorFactory: Operations.GetSdkTypeError,
      },
      options,
    );
  }

  /**
   * Get Sdk Types
   *
   * @remarks
   * Gets SDK types
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSdkTypesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSdkTypes(
    request: Operations.GetSdkTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SdkTypes, Operations.GetSdkTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sdktypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: sdkTypesSchema },
        errorFactory: Operations.GetSdkTypesError,
      },
      options,
    );
  }

  /**
   * Get Usage
   *
   * @remarks
   * Gets the usage data of a usage plan in a specified time interval.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetUsageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUsage(
    request: Operations.GetUsageRequest,
    options?: RequestOptions,
  ): ApiPromise<Usage, Operations.GetUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}/usage"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "usagePlanId", value: request.usagePlanId, schema: s.string() }],
        query: [
          { name: "startDate", value: request.startDate, schema: s.string() },
          { name: "endDate", value: request.endDate, schema: s.string() },
          { name: "keyId", value: request.keyId, schema: s.optional(s.string()) },
          { name: "position", value: request.position, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageSchema },
        errorFactory: Operations.GetUsageError,
      },
      options,
    );
  }

  /**
   * Preview Portal
   *
   * @remarks
   * Creates a portal preview.
   *
   * @returns Success
   *
   * @throws {@link Operations.PreviewPortalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  previewPortal(
    request: Operations.PreviewPortalRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.PreviewPortalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/portals/{PortalId}/preview"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalId", value: request.portalId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.PreviewPortalError,
      },
      options,
    );
  }

  /**
   * Publish Portal
   *
   * @remarks
   * Publishes a portal.
   *
   * @returns Success
   *
   * @throws {@link Operations.PublishPortalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publishPortal(
    request: Operations.PublishPortalRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.PublishPortalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/portals/{PortalId}/publish"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PortalId", value: request.portalId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2PortalsPublishRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.PublishPortalError,
      },
      options,
    );
  }

  /**
   * Reject Domain Name Access Association
   *
   * @remarks
   * Rejects a domain name access association with a private custom domain name. To reject a domain
   * name access association with an access association source in another AWS account, use this
   * operation. To remove a domain name access association with an access association source in your
   * own account, use the DeleteDomainNameAccessAssociation operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.RejectDomainNameAccessAssociationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectDomainNameAccessAssociation(
    request: Operations.RejectDomainNameAccessAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.RejectDomainNameAccessAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/rejectdomainnameaccessassociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "domainNameAccessAssociationArn",
            value: request.domainNameAccessAssociationArn,
            schema: s.string(),
          },
          { name: "domainNameArn", value: request.domainNameArn, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.RejectDomainNameAccessAssociationError,
      },
      options,
    );
  }

  /**
   * Update Account
   *
   * @remarks
   * Changes information about the current Account resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAccount(
    request: Operations.UpdateAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Account, Operations.UpdateAccountError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/account"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => accountRequestSchema)) },
      },
      {
        success: { kind: "json", schema: accountSchema },
        errorFactory: Operations.UpdateAccountError,
      },
      options,
    );
  }

  /**
   * Update Usage
   *
   * @remarks
   * Grants a temporary extension to the remaining quota of a usage plan associated with a specified
   * API key.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateUsageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AwsApiGatewayError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUsage(
    request: Operations.UpdateUsageRequest,
    options?: RequestOptions,
  ): ApiPromise<Usage, Operations.UpdateUsageError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/usageplans/{usagePlanId}/keys/{keyId}/usage"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "usagePlanId", value: request.usagePlanId, schema: s.string() },
          { name: "keyId", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usageplansKeysUsageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: usageSchema },
        errorFactory: Operations.UpdateUsageError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type DeleteAccessLogSettingsRequest = {
    /** The API identifier. */
    apiId: string;
    /**
     * The stage name. Stage names can only contain alphanumeric characters, hyphens, and
     * underscores. Maximum length is 128 characters.
     */
    stageName: string;
  };

  export class DeleteAccessLogSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessLogSettingsError> = [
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

  export type DeleteCorsConfigurationRequest = {
    /** The API identifier. */
    apiId: string;
  };

  export class DeleteCorsConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCorsConfigurationError> = [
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

  export type DeleteRouteRequestParameterRequest = {
    /** The API identifier. */
    apiId: string;
    /** The route request parameter key. */
    requestParameterKey: string;
    /** The route ID. */
    routeId: string;
  };

  export class DeleteRouteRequestParameterError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRouteRequestParameterError> = [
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

  export type DeleteRouteSettingsRequest = {
    /** The API identifier. */
    apiId: string;
    /** The route key. */
    routeKey: string;
    /**
     * The stage name. Stage names can only contain alphanumeric characters, hyphens, and
     * underscores. Maximum length is 128 characters.
     */
    stageName: string;
  };

  export class DeleteRouteSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRouteSettingsError> = [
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

  export type DisablePortalRequest = {
    /** The portal identifier. */
    portalId: string;
  };

  export class DisablePortalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisablePortalError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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

  export type ExportApiRequest = {
    /** The API identifier. */
    apiId: string;
    /**
     * The version of the API specification to use. OAS30, for OpenAPI 3.0, is the only supported
     * value.
     */
    specification: string;
    /** The output type of the exported definition file. Valid values are JSON and YAML. */
    outputType: string;
    /**
     * The version of the API Gateway export algorithm. API Gateway uses the latest version by
     * default. Currently, the only supported version is 1.0.
     */
    exportVersion?: string;
    /**
     * Specifies whether to include API Gateway extensions in the exported API definition. API
     * Gateway extensions are included by default.
     */
    includeExtensions?: boolean;
    /**
     * The name of the API stage to export. If you don't specify this property, a representation of
     * the latest API configuration is exported.
     */
    stageName?: string;
  };

  export class ExportApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportApiError> = [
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

  export class GetAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountError> = [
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

  export type GetExportRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The name of the Stage that will be exported. */
    stageName: string;
    /**
     * The type of export. Acceptable values are 'oas30' for OpenAPI 3.0.x and 'swagger' for
     * Swagger/OpenAPI 2.0.
     */
    exportType: string;
    /**
     * The content-type of the export, for example application/json. Currently application/json and
     * application/yaml are supported for exportType ofoas30 and swagger. This should be specified
     * in the Accept header for direct API requests.
     */
    accept?: string;
  };

  export class GetExportError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExportError> = [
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

  export type GetModelTemplateRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The name of the model for which to generate a template. */
    modelName: string;
  };

  export class GetModelTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelTemplateError> = [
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

  export type GetModelTemplateAmazonApiGatewayOperationsApiRequest = {
    /** The API identifier. */
    apiId: string;
    /** The model ID. */
    modelId: string;
  };

  export class GetModelTemplateAmazonApiGatewayOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelTemplateAmazonApiGatewayOperationsApiError> = [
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

  export type GetSdkRequest = {
    /** The string identifier of the associated RestApi. */
    restApiId: string;
    /** The name of the Stage that the SDK will use. */
    stageName: string;
    /**
     * The language for the generated SDK. Currently java, javascript, android, objectivec (for
     * iOS), swift (for iOS), and ruby are supported.
     */
    sdkType: string;
  };

  export class GetSdkError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSdkError> = [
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

  export type GetSdkTypeRequest = {
    /** The identifier of the queried SdkType instance. */
    id: string;
  };

  export class GetSdkTypeError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSdkTypeError> = [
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

  export type GetSdkTypesRequest = {
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
  };

  export class GetSdkTypesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSdkTypesError> = [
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

  export type GetUsageRequest = {
    /** The Id of the usage plan associated with the usage data. */
    usagePlanId: string;
    /** The starting date (e.g., 2016-01-01) of the usage data. */
    startDate: string;
    /** The ending date (e.g., 2016-12-31) of the usage data. */
    endDate: string;
    /** The Id of the API key associated with the resultant usage data. */
    keyId?: string;
    /** The current pagination position in the paged result set. */
    position?: string;
    /**
     * The maximum number of returned results per page. The default value is 25 and the maximum
     * value is 500.
     */
    limit?: number;
  };

  export class GetUsageError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsageError> = [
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

  export type PreviewPortalRequest = {
    /** The portal identifier. */
    portalId: string;
  };

  export class PreviewPortalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreviewPortalError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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

  export type PublishPortalRequest = {
    /** The portal identifier. */
    portalId: string;
    body?: V2PortalsPublishRequest;
  };

  export class PublishPortalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apigatewayBadRequestException", ApigatewayBadRequestException>
      | Declared<"apigatewayConflictException", ApigatewayConflictException>
      | Declared<"apigatewayNotFoundException", ApigatewayNotFoundException>
      | Declared<"apigatewayTooManyRequestsException", ApigatewayTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PublishPortalError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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

  export type RejectDomainNameAccessAssociationRequest = {
    /** The ARN of the domain name access association resource. */
    domainNameAccessAssociationArn: string;
    /** The ARN of the domain name. */
    domainNameArn: string;
  };

  export class RejectDomainNameAccessAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectDomainNameAccessAssociationError> = [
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

  export type UpdateAccountRequest = {
    body?: AccountRequest;
  };

  export class UpdateAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccountError> = [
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

  export type UpdateUsageRequest = {
    /** The Id of the usage plan associated with the usage data. */
    usagePlanId: string;
    /**
     * The identifier of the API key associated with the usage plan in which a temporary extension
     * is granted to the remaining quota.
     */
    keyId: string;
    body?: UsageplansKeysUsageRequest;
  };

  export class UpdateUsageError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUsageError> = [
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
