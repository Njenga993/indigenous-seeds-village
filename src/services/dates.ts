/** Calendar dates as yyyy-mm-dd strings, worked out in UTC so time zones never shift a night. */
const iso = (d: Date) => d.toISOString().slice(0, 10);
const utc = (date: string) => new Date(`${date}T00:00:00Z`);

export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(new Date());
export const addDays = (date: string, days: number) => iso(new Date(utc(date).getTime() + days * 86400000));
export const nightsBetween = (from: string, to: string) =>
  from && to ? Math.max(0, Math.round((utc(to).getTime() - utc(from).getTime()) / 86400000)) : 0;
export const longDate = (date: string) =>
  date ? utc(date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
