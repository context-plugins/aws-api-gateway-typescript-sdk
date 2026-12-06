import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayContentSchema, type DisplayContent } from "./display-content.js";

export type V2PortalproductsProductpagesRequestUpdateProductPage = {
  displayContent?: DisplayContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PortalproductsProductpagesRequestUpdateProductPageSchema: Schema<V2PortalproductsProductpagesRequestUpdateProductPage> =
  s.object<V2PortalproductsProductpagesRequestUpdateProductPage>(
    {
      displayContent: s.optional(s.lazy(() => displayContentSchema)),
      _keysMap: {
        displayContent: "DisplayContent",
      },
    },
    { additionalProperties: s.json() },
  );
