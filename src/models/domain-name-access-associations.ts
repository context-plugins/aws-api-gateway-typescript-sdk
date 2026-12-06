import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainNameAccessAssociationSchema,
  type DomainNameAccessAssociation,
} from "./domain-name-access-association.js";

export type DomainNameAccessAssociations = {
  /** The current page of elements from this collection. */
  items?: DomainNameAccessAssociation[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainNameAccessAssociationsSchema: Schema<DomainNameAccessAssociations> =
  s.object<DomainNameAccessAssociations>(
    {
      items: s.optional(s.array(s.lazy(() => domainNameAccessAssociationSchema))),
      position: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
