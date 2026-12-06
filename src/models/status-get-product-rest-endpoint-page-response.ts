import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the product REST endpoint page. */
export const StatusGetProductRestEndpointPageResponse = {
  Available: "AVAILABLE",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type StatusGetProductRestEndpointPageResponse =
  | (typeof StatusGetProductRestEndpointPageResponse)[keyof typeof StatusGetProductRestEndpointPageResponse]
  | (string & {});

export const statusGetProductRestEndpointPageResponseSchema: EnumSchema<StatusGetProductRestEndpointPageResponse> =
  s.enumOf<StatusGetProductRestEndpointPageResponse>(StatusGetProductRestEndpointPageResponse);
