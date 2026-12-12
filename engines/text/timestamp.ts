export type ParsedTimestamp = {
  unixSeconds: number;
  iso: string;
  utc: string;
  local: string;
};

function describe(date: Date): ParsedTimestamp {
  if (Number.isNaN(date.getTime())) {
    throw new Error("That doesn't look like a valid date or timestamp.");
  }
  return {
    unixSeconds: Math.floor(date.getTime() / 1000),
    iso: date.toISOString(),
    utc: date.toUTCString(),
    local: date.toLocaleString(),
  };
}

/** Accepts a Unix timestamp (seconds or milliseconds) and returns its readable forms. */
export function parseUnixTimestamp(input: string): ParsedTimestamp {
  const trimmed = input.trim();
  if (!/^-?\d+$/.test(trimmed)) {
    throw new Error("Enter a Unix timestamp made only of digits (seconds or milliseconds).");
  }
  const n = Number(trimmed);
  // 10-digit numbers are seconds, 13-digit numbers are milliseconds.
  const ms = trimmed.replace("-", "").length > 10 ? n : n * 1000;
  return describe(new Date(ms));
}

/** Accepts an ISO 8601 / human-readable date string and returns its readable forms. */
export function parseDateString(input: string): ParsedTimestamp {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error("Enter a date to convert.");
  }
  return describe(new Date(trimmed));
}

/** The current moment, for a "use now" shortcut. */
export function nowTimestamp(): ParsedTimestamp {
  return describe(new Date());
}
