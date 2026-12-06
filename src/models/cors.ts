import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cors = {
  /**
   * Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.
   */
  allowCredentials?: boolean;
  /** Represents a collection of allowed headers. Supported only for HTTP APIs. */
  allowHeaders?: string[];
  /** Represents a collection of allowed HTTP methods. Supported only for HTTP APIs. */
  allowMethods?: string[];
  /** Represents a collection of allowed origins. Supported only for HTTP APIs. */
  allowOrigins?: string[];
  /** Represents a collection of exposed headers. Supported only for HTTP APIs. */
  exposeHeaders?: string[];
  /**
   * The number of seconds that the browser should cache preflight request results. Supported only
   * for HTTP APIs.
   */
  maxAge?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const corsSchema: Schema<Cors> = s.object<Cors>(
  {
    allowCredentials: s.optional(s.boolean()),
    allowHeaders: s.optional(s.array(s.string())),
    allowMethods: s.optional(s.array(s.string())),
    allowOrigins: s.optional(s.array(s.string())),
    exposeHeaders: s.optional(s.array(s.string())),
    maxAge: s.optional(s.int()),
    _keysMap: {
      allowCredentials: "AllowCredentials",
      allowHeaders: "AllowHeaders",
      allowMethods: "AllowMethods",
      allowOrigins: "AllowOrigins",
      exposeHeaders: "ExposeHeaders",
      maxAge: "MaxAge",
    },
  },
  { additionalProperties: s.json() },
);
