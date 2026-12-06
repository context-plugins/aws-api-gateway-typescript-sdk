import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductPageSummaryNoBody = {
  /** The timestamp when the product page was last modified. */
  lastModified: Date;
  /** The page title. */
  pageTitle: string;
  /** The ARN of the product page. */
  productPageArn: string;
  /** The product page identifier. */
  productPageId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productPageSummaryNoBodySchema: Schema<ProductPageSummaryNoBody> =
  s.object<ProductPageSummaryNoBody>(
    {
      lastModified: s.dateTime(),
      pageTitle: s.string(),
      productPageArn: s.string(),
      productPageId: s.string(),
      _keysMap: {
        lastModified: "LastModified",
        pageTitle: "PageTitle",
        productPageArn: "ProductPageArn",
        productPageId: "ProductPageId",
      },
    },
    { additionalProperties: s.json() },
  );
