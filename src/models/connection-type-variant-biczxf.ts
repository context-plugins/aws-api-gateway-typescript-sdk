import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the network connection to the integration endpoint. The valid value is INTERNET for
 * connections through the public routable internet or VPC_LINK for private connections between API
 * Gateway and a network load balancer in a VPC. The default value is INTERNET.
 */
export const ConnectionTypeVariantBiczxf = {
  Internet: "INTERNET",
  VpcLink: "VPC_LINK",
} as const;
export type ConnectionTypeVariantBiczxf =
  | (typeof ConnectionTypeVariantBiczxf)[keyof typeof ConnectionTypeVariantBiczxf]
  | (string & {});

export const connectionTypeVariantBiczxfSchema: EnumSchema<ConnectionTypeVariantBiczxf> =
  s.enumOf<ConnectionTypeVariantBiczxf>(ConnectionTypeVariantBiczxf);
