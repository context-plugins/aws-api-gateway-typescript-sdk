import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomColors = {
  /** Represents the accent color. */
  accentColor: string;
  /** Represents the background color. */
  backgroundColor: string;
  /** The errorValidationColor. */
  errorValidationColor: string;
  /** Represents the header color. */
  headerColor: string;
  /** Represents the navigation color. */
  navigationColor: string;
  /** Represents the text color. */
  textColor: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customColorsSchema: Schema<CustomColors> = s.object<CustomColors>(
  {
    accentColor: s.string(),
    backgroundColor: s.string(),
    errorValidationColor: s.string(),
    headerColor: s.string(),
    navigationColor: s.string(),
    textColor: s.string(),
    _keysMap: {
      accentColor: "AccentColor",
      backgroundColor: "BackgroundColor",
      errorValidationColor: "ErrorValidationColor",
      headerColor: "HeaderColor",
      navigationColor: "NavigationColor",
      textColor: "TextColor",
    },
  },
  { additionalProperties: s.json() },
);
