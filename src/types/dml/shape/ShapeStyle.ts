import type { Color } from '../../colors/Color.ts';
import type { FontStyleIndex } from './FontStyleIndex.ts';

/**
 * A shape's references to the theme's formatting styles.
 *
 * A shape can take its outline, fill, effects, and text font from the theme
 * ({@link Theme.formatScheme} and {@link Theme.fontScheme}) instead of defining them itself. Each
 * reference picks a style from one of the theme's style lists by index, and gives a color to use
 * wherever that style uses the placeholder color (`phClr`).
 *
 * A line, fill, or font set on the shape itself takes precedence over the style it refers to.
 *
 * @group Drawings
 */
export type ShapeStyle = {
  /**
   * The shape's outline, as a style from the theme's line styles (`formatScheme.lines`).
   * The index is 1-based. An index of 0 means the shape has no outline from the theme.
   */
  line?: {
    /**
     * The color to use for the placeholder color in the line style.
    */
    color: Color,
    /**
     * The 1-based index of a style in the theme's line styles.
     */
    index: number
  },
  /**
   * The shape's fill, as a style from the theme's fill styles (`formatScheme.fills` and
   * `formatScheme.backgroundFills`).
   * An index of 0 or 1000 means the shape has no fill from the theme.
   */
  fill?: {
    /**
     * The color to use for the placeholder color in the fill style.
     */
    color: Color,
    /**
     * The index of a fill style in the theme. Indexes 1–999 refer to the fill styles (1 is the
     * first), and indexes from 1001 refer to the background fill styles (1001 is the first).
     */
    index: number
  },
  /**
   * The shape's effects (such as shadows or glows), as a style from the theme's effect styles.
   * The index is 1-based. An index of 0 means the shape has no effects from the theme. JSF
   * doesn't include the theme's effect styles yet.
   */
  effect?: {
    /**
     * The color to use for the placeholder color in the effect style.
     * */
    color: Color,
    /**
     * The 1-based index of a style in the theme's effect styles.
     */
    index: number
  },
  /**
   * The font and color of the shape's text, as one of the theme's fonts (`fontScheme`).
   */
  font?: {
    /**
     * The color of the shape's text.
     * */
    color: Color,
    /**
     * Which of the theme's fonts the text uses: the major (headings) or minor (body) font, or none.
     */
    index: FontStyleIndex
  },
};
