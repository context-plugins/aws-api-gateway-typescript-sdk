import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customColorsSchema, type CustomColors } from "./custom-colors.js";

export type PortalTheme = {
  customColors: CustomColors;
  /** The timestamp when the logo was last uploaded. */
  logoLastUploaded?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalThemeSchema: Schema<PortalTheme> = s.object<PortalTheme>(
  {
    customColors: customColorsSchema,
    logoLastUploaded: s.optional(s.dateTime()),
    _keysMap: {
      customColors: "CustomColors",
      logoLastUploaded: "LogoLastUploaded",
    },
  },
  { additionalProperties: s.json() },
);
