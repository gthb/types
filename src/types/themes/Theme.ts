import type { ThemeCustomColor } from './ThemeCustomColor.ts';
import type { ThemeColorScheme } from './ThemeColorScheme.ts';
import type { ThemeFontScheme } from './ThemeFontScheme.ts';
import type { ThemeFormatScheme } from './ThemeFormatScheme.ts';

/**
 * Workbook theme.
 *
 * This covers colours, fonts, and the fill and line styles that shapes use. It does not include
 * effect styles. This is left for a future date.
 *
 * @group Themes
 */
export type Theme = {
  /**
   * Theme name.
   *
   * @default ""
   */
  name?: string;
  /**
   * Theme colour palette.
   */
  colorScheme: ThemeColorScheme;
  /**
   * Theme major/minor font choice.
   */
  fontScheme: ThemeFontScheme;
  /**
   * Fill and line styles that shapes refer to by index.
   * When absent, the format scheme of the preset theme that {@link Workbook.themeId} names is
   * used, or that of the current default Office theme when there's no `themeId`.
   */
  formatScheme?: ThemeFormatScheme;
  /**
   * Custom colour palettes.
   */
  customColors?: ThemeCustomColor[];
};
