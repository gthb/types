/**
 * A threshold at the lowest (`min`) or highest (`max`) value in the range.
 *
 * @group ConditionalFormatting
 */
export type CFMinMaxThreshold = {
  /**
   * Type discriminator.
   */
  type: 'min' | 'max';
};
