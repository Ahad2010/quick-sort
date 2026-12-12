/**
 * Shared file limits (docs/PRD.md: "3 at a time, 50 MB per file and 200
 * pages per PDF, to be confirmed by device tests"). Kept in one place so a
 * future paid plan can raise them without touching tool code.
 */
export const MAX_FILES_PER_BATCH = 3;
export const MAX_FILE_SIZE_MB = 50;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const MAX_PDF_PAGES = 200;
