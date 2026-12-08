import type { integer } from '../integer.ts';
import type { PixelValue } from '../PixelValue.ts';

/**
 * A workbook view.
 *
 * A workbook view is the display settings that apply to the entire workbook. Workbook view settings
 * include:
 *
 * - Active sheet
 * - Window size and position
 * - Window state (whether the window is maximised, minimised, etc)
 * - Scroll bar visibility
 *
 * Currently JSF does not include all available settings for a workbook.
 *
 * @group Workbooks
 */
export type WorkbookView = {
  /**
   * Index to the active sheet in this workbook view. The default value is 0 (first sheet).
   *
   * @default 0
   */
  activeSheet?: integer;
  /**
   * Specifies the x and y coordinates for the screen position of the upper left corner of the
   * workbook view.
   *
   * Use this to display the workbook as its creator intended. For example, if the workbook is
   * displayed in a window in a desktop environment, use this value to position the top-left of the
   * window.
   */
  pos?: [PixelValue, PixelValue];
  /**
   * Specifies the width and height of the workbook view.
   *
   * Use this to display the workbook as its creator intended. For example, if the workbook is
   * displayed in a window in a desktop environment, use this value to determine the size of the
   * window. If the window has any chrome (e.g. title bar, menus, toolbar, scrollbar), the workbook
   * view's height and width include it.
   */
  size?: [PixelValue, PixelValue];
};
