import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatusException = {
  /** The exception. */
  exception?: string;
  /** The error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusExceptionSchema: Schema<StatusException> = s.object<StatusException>(
  {
    exception: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      exception: "Exception",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
