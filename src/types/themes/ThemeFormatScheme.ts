import type { Fill } from '../dml/shape/fill/index.ts';
import type { Line } from '../dml/shape/line/index.ts';

/**
 * Theme format scheme: the fill and line styles that shapes can use.
 *
 * A shape refers to these styles by index through its {@link ShapeStyle}, with a color that
 * replaces the placeholder color wherever the style uses it.
 *
 * @group Themes
 */
export type ThemeFormatScheme = {
  /**
   * Name of the format scheme.
   */
  name: string;
  /**
   * Fill styles. A shape style's fill index refers to these, unless it's marked as a background
   * fill.
   */
  fills: Fill[];
  /**
   * Background fill styles. A shape style's fill index refers to these when it's marked as a
   * background fill.
   */
  backgroundFills: Fill[];
  /**
   * Line styles. A shape style's line index refers to these.
   */
  lines: Line[];
};
