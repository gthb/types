import type { AlternateUrls } from './AlternateUrls.ts';
import type { ExternalDefinedName } from './ExternalDefinedName.ts';
import type { ExternalWorksheet } from './ExternalWorksheet.ts';

/**
 * A cell from another workbook (i.e. another file) that is referenced in this workbook.
 *
 * @group Workbooks
 */
export type External = {
  /**
   * Filename being referenced.
   */
  name: string;
  /**
   * Relevant worksheets from an external workbook.
   *
   * These will only be a subset of sheets needed to run calculations, so indexes from the original
   * workbooks will not be preserved.
   */
  sheets: ExternalWorksheet[];
  /**
   * Relevant defined names from an external workbook.
   */
  names: ExternalDefinedName[];
  /**
   * Indicates that the path to the external workbook file is unknown or missing.
   * In XLSX, this corresponds to the xlPathMissing relationship type.
   */
  pathMissing?: boolean;
  /**
   * Alternate URLs for the external workbook (cloud-sourced externals). See
   * {@link AlternateUrls}.
   */
  alternateUrls?: AlternateUrls;
};
