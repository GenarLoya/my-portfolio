const longDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  // Frontmatter dates are UTC midnight; local time could show the previous day.
  timeZone: "UTC",
});

export function formatDateLong(date: Date): string {
  return longDate.format(date);
}
