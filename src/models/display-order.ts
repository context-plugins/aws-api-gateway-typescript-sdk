import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sectionSchema, type Section } from "./section.js";

export type DisplayOrder = {
  /**
   * Represents a list of sections which include section name and list of product REST endpoints for
   * a product.
   */
  contents?: Section[];
  /** The ARN of the overview page. */
  overviewPageArn?: string;
  /** The product page ARNs. */
  productPageArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const displayOrderSchema: Schema<DisplayOrder> = s.object<DisplayOrder>(
  {
    contents: s.optional(s.array(s.lazy(() => sectionSchema))),
    overviewPageArn: s.optional(s.string()),
    productPageArns: s.optional(s.array(s.string())),
    _keysMap: {
      contents: "Contents",
      overviewPageArn: "OverviewPageArn",
      productPageArns: "ProductPageArns",
    },
  },
  { additionalProperties: s.json() },
);
