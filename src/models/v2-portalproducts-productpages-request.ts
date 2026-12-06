import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayContentSchema, type DisplayContent } from "./display-content.js";

export type V2PortalproductsProductpagesRequest = {
  displayContent: DisplayContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalproductsProductpagesRequestSchema: Schema<V2PortalproductsProductpagesRequest> =
  s.object<V2PortalproductsProductpagesRequest>(
    {
      displayContent: displayContentSchema,
      _keysMap: {
        displayContent: "DisplayContent",
      },
    },
    { additionalProperties: s.json() },
  );
