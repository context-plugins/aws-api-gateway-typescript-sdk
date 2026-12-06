import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ApiKeysApi } from "./resources/api-keys-api.js";
import { Apimappings } from "./resources/apimappings.js";
import { Apis } from "./resources/apis.js";
import { AuthorizersApi } from "./resources/authorizers-api.js";
import { BasePathMappingsApi } from "./resources/base-path-mappings-api.js";
import { Cache } from "./resources/cache.js";
import { ClientcertificatesApi } from "./resources/clientcertificates-api.js";
import { Connections } from "./resources/connections.js";
import { DeploymentsApi } from "./resources/deployments-api.js";
import { Documentation } from "./resources/documentation.js";
import { DomainNamesApi } from "./resources/domain-names-api.js";
import { DomainnameaccessassociationsApi } from "./resources/domainnameaccessassociations-api.js";
import { GatewayResponsesApi } from "./resources/gateway-responses-api.js";
import { Integrationresponses } from "./resources/integrationresponses.js";
import { Integrations } from "./resources/integrations.js";
import { Keys } from "./resources/keys.js";
import { Methods } from "./resources/methods.js";
import { ModelsApi } from "./resources/models-api.js";
import { Operations } from "./resources/operations.js";
import { Portalproducts } from "./resources/portalproducts.js";
import { Portals } from "./resources/portals.js";
import { Productpages } from "./resources/productpages.js";
import { Productrestendpointpages } from "./resources/productrestendpointpages.js";
import { RequestValidatorsApi } from "./resources/request-validators-api.js";
import { ResourcesApi } from "./resources/resources-api.js";
import { Responses } from "./resources/responses.js";
import { RestApisApi } from "./resources/rest-apis-api.js";
import { Routeresponses } from "./resources/routeresponses.js";
import { Routes } from "./resources/routes.js";
import { Routingrules } from "./resources/routingrules.js";
import { Sharingpolicy } from "./resources/sharingpolicy.js";
import { StagesApi } from "./resources/stages-api.js";
import { TagsApi } from "./resources/tags-api.js";
import { UsagePlansApi } from "./resources/usage-plans-api.js";
import { VpclinksApi } from "./resources/vpclinks-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon API Gateway. 6 operation(s).
 */
export class AwsApiGatewayClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #apiKeysApi?: ApiKeysApi;
  #apimappings?: Apimappings;
  #apis?: Apis;
  #authorizersApi?: AuthorizersApi;
  #basePathMappingsApi?: BasePathMappingsApi;
  #cache?: Cache;
  #clientcertificatesApi?: ClientcertificatesApi;
  #connections?: Connections;
  #deploymentsApi?: DeploymentsApi;
  #documentation?: Documentation;
  #domainNamesApi?: DomainNamesApi;
  #domainnameaccessassociationsApi?: DomainnameaccessassociationsApi;
  #gatewayResponsesApi?: GatewayResponsesApi;
  #integrationresponses?: Integrationresponses;
  #integrations?: Integrations;
  #keys?: Keys;
  #methods?: Methods;
  #modelsApi?: ModelsApi;
  #operations?: Operations;
  #portalproducts?: Portalproducts;
  #portals?: Portals;
  #productpages?: Productpages;
  #productrestendpointpages?: Productrestendpointpages;
  #requestValidatorsApi?: RequestValidatorsApi;
  #resourcesApi?: ResourcesApi;
  #responses?: Responses;
  #restApisApi?: RestApisApi;
  #routeresponses?: Routeresponses;
  #routes?: Routes;
  #routingrules?: Routingrules;
  #sharingpolicy?: Sharingpolicy;
  #stagesApi?: StagesApi;
  #tagsApi?: TagsApi;
  #usagePlansApi?: UsagePlansApi;
  #vpclinksApi?: VpclinksApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AWS_API_GATEWAY_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AwsApiGatewayClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get apiKeysApi(): ApiKeysApi {
    return (this.#apiKeysApi ??= new ApiKeysApi(this.#rawClient, this.#servers, this.#auth));
  }

  get apimappings(): Apimappings {
    return (this.#apimappings ??= new Apimappings(this.#rawClient, this.#servers, this.#auth));
  }

  get apis(): Apis {
    return (this.#apis ??= new Apis(this.#rawClient, this.#servers, this.#auth));
  }

  get authorizersApi(): AuthorizersApi {
    return (this.#authorizersApi ??= new AuthorizersApi(this.#rawClient, this.#servers, this.#auth));
  }

  get basePathMappingsApi(): BasePathMappingsApi {
    return (this.#basePathMappingsApi ??= new BasePathMappingsApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get cache(): Cache {
    return (this.#cache ??= new Cache(this.#rawClient, this.#servers, this.#auth));
  }

  get clientcertificatesApi(): ClientcertificatesApi {
    return (this.#clientcertificatesApi ??= new ClientcertificatesApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get connections(): Connections {
    return (this.#connections ??= new Connections(this.#rawClient, this.#servers, this.#auth));
  }

  get deploymentsApi(): DeploymentsApi {
    return (this.#deploymentsApi ??= new DeploymentsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get documentation(): Documentation {
    return (this.#documentation ??= new Documentation(this.#rawClient, this.#servers, this.#auth));
  }

  get domainNamesApi(): DomainNamesApi {
    return (this.#domainNamesApi ??= new DomainNamesApi(this.#rawClient, this.#servers, this.#auth));
  }

  get domainnameaccessassociationsApi(): DomainnameaccessassociationsApi {
    return (this.#domainnameaccessassociationsApi ??= new DomainnameaccessassociationsApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get gatewayResponsesApi(): GatewayResponsesApi {
    return (this.#gatewayResponsesApi ??= new GatewayResponsesApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get integrationresponses(): Integrationresponses {
    return (this.#integrationresponses ??= new Integrationresponses(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get integrations(): Integrations {
    return (this.#integrations ??= new Integrations(this.#rawClient, this.#servers, this.#auth));
  }

  get keys(): Keys {
    return (this.#keys ??= new Keys(this.#rawClient, this.#servers, this.#auth));
  }

  get methods(): Methods {
    return (this.#methods ??= new Methods(this.#rawClient, this.#servers, this.#auth));
  }

  get modelsApi(): ModelsApi {
    return (this.#modelsApi ??= new ModelsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get portalproducts(): Portalproducts {
    return (this.#portalproducts ??= new Portalproducts(this.#rawClient, this.#servers, this.#auth));
  }

  get portals(): Portals {
    return (this.#portals ??= new Portals(this.#rawClient, this.#servers, this.#auth));
  }

  get productpages(): Productpages {
    return (this.#productpages ??= new Productpages(this.#rawClient, this.#servers, this.#auth));
  }

  get productrestendpointpages(): Productrestendpointpages {
    return (this.#productrestendpointpages ??= new Productrestendpointpages(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get requestValidatorsApi(): RequestValidatorsApi {
    return (this.#requestValidatorsApi ??= new RequestValidatorsApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get resourcesApi(): ResourcesApi {
    return (this.#resourcesApi ??= new ResourcesApi(this.#rawClient, this.#servers, this.#auth));
  }

  get responses(): Responses {
    return (this.#responses ??= new Responses(this.#rawClient, this.#servers, this.#auth));
  }

  get restApisApi(): RestApisApi {
    return (this.#restApisApi ??= new RestApisApi(this.#rawClient, this.#servers, this.#auth));
  }

  get routeresponses(): Routeresponses {
    return (this.#routeresponses ??= new Routeresponses(this.#rawClient, this.#servers, this.#auth));
  }

  get routes(): Routes {
    return (this.#routes ??= new Routes(this.#rawClient, this.#servers, this.#auth));
  }

  get routingrules(): Routingrules {
    return (this.#routingrules ??= new Routingrules(this.#rawClient, this.#servers, this.#auth));
  }

  get sharingpolicy(): Sharingpolicy {
    return (this.#sharingpolicy ??= new Sharingpolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get stagesApi(): StagesApi {
    return (this.#stagesApi ??= new StagesApi(this.#rawClient, this.#servers, this.#auth));
  }

  get tagsApi(): TagsApi {
    return (this.#tagsApi ??= new TagsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get usagePlansApi(): UsagePlansApi {
    return (this.#usagePlansApi ??= new UsagePlansApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vpclinksApi(): VpclinksApi {
    return (this.#vpclinksApi ??= new VpclinksApi(this.#rawClient, this.#servers, this.#auth));
  }
}
