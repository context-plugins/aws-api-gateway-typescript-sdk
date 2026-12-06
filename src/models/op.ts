import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An update operation to be performed with this PATCH request. The valid value can be add, remove,
 * replace or copy. Not all valid operations are supported for a given resource. Support of the
 * operations depends on specific operational contexts. Attempts to apply an unsupported operation
 * on a resource will return an error message..
 */
export const Op = {
  Add: "add",
  Remove: "remove",
  Replace: "replace",
  Move: "move",
  Copy: "copy",
  Test: "test",
} as const;
export type Op = (typeof Op)[keyof typeof Op] | (string & {});

export const opSchema: EnumSchema<Op> = s.enumOf<Op>(Op);
