import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisplayContent = {
  /** The body. */
  body: string;
  /** The title. */
  title: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const displayContentSchema: Schema<DisplayContent> = s.object<DisplayContent>(
  {
    body: s.string(),
    title: s.string(),
    _keysMap: {
      body: "Body",
      title: "Title",
    },
  },
  { additionalProperties: s.json() },
);
