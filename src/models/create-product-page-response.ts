import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayContentSchema, type DisplayContent } from "./display-content.js";

export type CreateProductPageResponse = {
  displayContent?: DisplayContent;
  /** The timestamp when the product page was last modified. */
  lastModified?: Date;
  /** The ARN of the product page. */
  productPageArn?: string;
  /** The product page identifier. */
  productPageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProductPageResponseSchema: Schema<CreateProductPageResponse> =
  s.object<CreateProductPageResponse>(
    {
      displayContent: s.optional(s.lazy(() => displayContentSchema)),
      lastModified: s.optional(s.dateTime()),
      productPageArn: s.optional(s.string()),
      productPageId: s.optional(s.string()),
      _keysMap: {
        displayContent: "DisplayContent",
        lastModified: "LastModified",
        productPageArn: "ProductPageArn",
        productPageId: "ProductPageId",
      },
    },
    { additionalProperties: s.json() },
  );
