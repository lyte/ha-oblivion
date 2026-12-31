export interface ZonedClock {
  hour: number;
  minute: number;
  second: number;
}

function part(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): number {
  return Number(parts.find((item) => item.type === type)?.value ?? 0);
}

/** Clock fields in Home Assistant's configured time zone, not the browser zone. */
export function zonedClock(date: Date, timeZone?: string): ZonedClock {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timeZone || undefined,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = part(parts, "hour");
  return {
    hour: hour === 24 ? 0 : hour,
    minute: part(parts, "minute"),
    second: part(parts, "second"),
  };
}

export function formatZonedTime(
  date: Date,
  language: string,
  timeZone: string | undefined,
  options: Intl.DateTimeFormatOptions,
): string {
  return date.toLocaleTimeString(language, {
    ...options,
    ...(timeZone ? { timeZone } : {}),
  });
}

export function formatZonedDate(
  date: Date,
  language: string,
  timeZone: string | undefined,
  options: Intl.DateTimeFormatOptions,
): string {
  return date.toLocaleDateString(language, {
    ...options,
    ...(timeZone ? { timeZone } : {}),
  });
}
