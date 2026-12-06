import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonApiGatewayConnectionsApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://apigateway.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonApiGatewayConnectionsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://execute-api.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonApiGatewayConnectionsApi: resolveBaseUrl(
      defaultAmazonApiGatewayConnectionsApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonApiGatewayConnectionsApi: (subPath) => ({
      baseUrl: base.defaultAmazonApiGatewayConnectionsApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonApiGatewayConnectionsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonApiGatewayConnectionsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonApiGatewayConnectionsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonApiGatewayConnectionsApi.region.decode(
        options.serverOptions?.defaultAmazonApiGatewayConnectionsApi?.region,
      ),
    },
  };
}
