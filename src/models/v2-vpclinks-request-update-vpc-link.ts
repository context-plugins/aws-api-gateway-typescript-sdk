import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2VpclinksRequestUpdateVpcLink = {
  /** The name of the VPC link. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2VpclinksRequestUpdateVpcLinkSchema: Schema<V2VpclinksRequestUpdateVpcLink> =
  s.object<V2VpclinksRequestUpdateVpcLink>(
    {
      name: s.optional(s.string()),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
