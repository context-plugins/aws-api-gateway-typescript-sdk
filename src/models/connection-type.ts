import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the network connection to the integration endpoint. Specify INTERNET for connections
 * through the public routable internet or VPC_LINK for private connections between API Gateway and
 * resources in a VPC. The default value is INTERNET.
 */
export const ConnectionType = {
  Internet: "INTERNET",
  VpcLink: "VPC_LINK",
} as const;
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType] | (string & {});

export const connectionTypeSchema: EnumSchema<ConnectionType> = s.enumOf<ConnectionType>(ConnectionType);
