/* global process */
import { formatDate } from "./utils";

describe("formatDate", () => {
  const originalTZ = process.env.TZ;
  afterEach(() => {
    if (originalTZ === undefined) delete process.env.TZ;
    else process.env.TZ = originalTZ;
  });

  it.each(["America/Los_Angeles", "America/New_York", "UTC", "Asia/Kolkata", "Pacific/Kiritimati"])(
    "keeps the calendar day of a date-only value in %s",
    (timeZone) => {
      process.env.TZ = timeZone;

      expect(formatDate("2026-03-05")).toBe(new Date(2026, 2, 5).toLocaleDateString());
    }
  );
});
