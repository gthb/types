import type { LineEndSize } from './LineEndSize.ts';
import type { LineEndType } from './LineEndType.ts';

/**
 * Defines a line ending decoration.
 *
 * @group Drawings
 */
export type LineEnd = {
  /**
   * The type of decoration to render.
   * @default "none"
   */
  type: LineEndType;

  /**
   * Width size of the ending decoration.
   * @default "med"
   */
  width?: LineEndSize;

  /**
   * Length size of the ending decoration.
   * @default "med"
   */
  len?: LineEndSize;
};
