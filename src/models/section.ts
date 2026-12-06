import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Section = {
  /** The ARNs of the product REST endpoint pages in a portal product. */
  productRestEndpointPageArns: string[];
  /** The section name. */
  sectionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sectionSchema: Schema<Section> = s.object<Section>(
  {
    productRestEndpointPageArns: s.array(s.string()),
    sectionName: s.string(),
    _keysMap: {
      productRestEndpointPageArns: "ProductRestEndpointPageArns",
      sectionName: "SectionName",
    },
  },
  { additionalProperties: s.json() },
);
