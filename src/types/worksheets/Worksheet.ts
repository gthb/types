import type { Cell } from '../Cell.ts';
import type { CellId } from '../CellId.ts';
import type { GridSize } from '../GridSize.ts';
import type { Note } from '../Note.ts';
import type { ThreadedComment } from '../comments/index.ts';
import type { CFRule } from '../conditionalFormatting/index.ts';
import type { Drawing } from '../dml/Drawing.ts';
import type { PageMargins } from './PageMargins.ts';
import type { WorksheetDefaults } from './WorksheetDefaults.ts';
import type { WorksheetView } from './WorksheetView.ts';

/**
 * A rectangle of cells. A sheet within a spreadsheet.
 *
 * @group Workbooks
 */
export type Worksheet = {
  /**
   * Name of the worksheet.
   */
  name: string;
  /**
   * The cells belonging to the worksheet that have some data attached.
   */
  cells: Record<CellId, Cell>;
  comments?: ThreadedComment[];
  notes?: Note[];
  /**
   * Widths and styles of the columns in the worksheet.
   */
  columns?: GridSize[];
  /**
   * Heights and styles of the rows in the worksheet.
   */
  rows?: GridSize[];
  /**
   * Ranges that capture which cells have been merged.
   */
  merges?: string[];
  /**
   * A collection of default properties that apply to cells, rows, or columns in the worksheet.
   */
  defaults?: WorksheetDefaults;
  /**
   * Whether or not the sheet should be shown to a user in a UI displaying the workbook.
   *
   * - 0 = sheet is visible
   * - 1 = sheet is hidden
   * - 2 = sheet is "very hidden"
   *
   * @see {@link https://exceloffthegrid.com/make-excel-sheets-very-hidden/}
   */
  hidden?: 0 | 1 | 2;
  /**
   * The different display configurations saved for the worksheet.
   */
  views?: WorksheetView[];
  /**
   * A list of drawings that appear in this worksheet.
   */
  drawings?: Drawing[];
  /**
   * Conditional formatting rules for this worksheet.
   *
   * Conditional formatting automatically changes how cells look based on rules set by the user. It
   * can be applied to ranges, tables, or pivot tables. Each rule holds the ranges it applies to, so
   * multiple rules can be applied to the same area of a worksheet.
   */
  conditionalFormatting?: CFRule[];
  /**
   * Print/page-layout margins in inches. Used by applications that print the worksheet or render
   * print previews. When absent, applications apply their own defaults.
   *
   * @default { left: 0.7, right: 0.7, top: 0.75, bottom: 0.75, header: 0.3, footer: 0.3 }
   */
  pageMargins?: PageMargins;
};
