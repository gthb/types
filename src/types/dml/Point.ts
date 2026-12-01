import type { EmuValue } from './EmuValue.ts';

/**
 * 2D position in EMUs.
 *
 * Represents a point in 2D space using absolute coordinates measured in EMUs.
 *
 * @group Drawings
 */
export type Point = {
  /**
   * Horizontal position (X-axis).
   */
  x: EmuValue;

  /**
   * Vertical position (Y-axis).
   */
  y: EmuValue;
};
