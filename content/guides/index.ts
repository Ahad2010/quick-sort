import type { GuideContent } from "./types";
import howToMergePdfFiles from "./how-to-merge-pdf-files";
import howToOpenHeicPhotosOnWindows from "./how-to-open-heic-photos-on-windows";
import howToTurnPhotosIntoOnePdf from "./how-to-turn-photos-into-one-pdf";
import howToShrinkPhotosForEmail from "./how-to-shrink-photos-for-email";
import howToOpenACsvFileInExcel from "./how-to-open-a-csv-file-in-excel";

/** Every published guide, in the order shown on /guides/. */
export const GUIDES: GuideContent[] = [
  howToMergePdfFiles,
  howToTurnPhotosIntoOnePdf,
  howToOpenHeicPhotosOnWindows,
  howToShrinkPhotosForEmail,
  howToOpenACsvFileInExcel,
];

export const guideBySlug = (slug: string): GuideContent | undefined =>
  GUIDES.find((guide) => guide.slug === slug);

/** The one guide (if any) whose `tools` list includes this tool slug, for a small backlink on the tool page. */
export const guideForTool = (toolSlug: string): GuideContent | undefined =>
  GUIDES.find((guide) => guide.tools.includes(toolSlug));
