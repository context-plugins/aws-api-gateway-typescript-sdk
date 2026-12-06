import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalThemeSchema, type PortalTheme } from "./portal-theme.js";

export type PortalContent = {
  /** A description of the portal. */
  description?: string;
  /** The display name for the portal. */
  displayName: string;
  theme: PortalTheme;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalContentSchema: Schema<PortalContent> = s.object<PortalContent>(
  {
    description: s.optional(s.string()),
    displayName: s.string(),
    theme: portalThemeSchema,
    _keysMap: {
      description: "Description",
      displayName: "DisplayName",
      theme: "Theme",
    },
  },
  { additionalProperties: s.json() },
);
