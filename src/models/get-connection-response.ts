import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identitySchema, type Identity } from "./identity.js";

export type GetConnectionResponse = {
  /** The time in ISO 8601 format for when the connection was established. */
  connectedAt?: Date;
  identity?: Identity;
  /** The time in ISO 8601 format for when the connection was last active. */
  lastActiveAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectionResponseSchema: Schema<GetConnectionResponse> = s.object<GetConnectionResponse>(
  {
    connectedAt: s.optional(s.dateTime()),
    identity: s.optional(s.lazy(() => identitySchema)),
    lastActiveAt: s.optional(s.dateTime()),
    _keysMap: {
      connectedAt: "ConnectedAt",
      identity: "Identity",
      lastActiveAt: "LastActiveAt",
    },
  },
  { additionalProperties: s.json() },
);
