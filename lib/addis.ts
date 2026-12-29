/** Everything about time and light in Addis Ababa. */

export type Light = "dawn" | "day" | "dusk" | "night"
export const lights: Light[] = ["dawn", "day", "dusk", "night"]

/**
 * Which light Addis is in, from the sun's real height above the horizon.
 * Must stay self-contained: layout.tsx turns it into a string for the boot script.
 */
export function addisLight(ms: number): Light {
  const r = Math.PI / 180
  const d = ms / 86400000 - 10957.5
  const g = (357.529 + 0.98560028 * d) * r
  const l = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * r
  const e = 23.439 * r
  const dec = Math.asin(Math.sin(e) * Math.sin(l))
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l))
  const hour = (280.46062 + 360.98564737 * d + 38.74) * r - ra
  const lat = 9.03 * r
  const alt = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hour)) / r
  if (alt < -6) return "night"
  if (alt > 12) return "day"
  return Math.sin(hour) < 0 ? "dawn" : "dusk"
}

const TZ = "Africa/Addis_Ababa"

export function worldTime(now: Date) {
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ }).format(now)
}

/** The day is counted from sunrise, so 09:00 is 3:00 in the morning. */
export function ethiopianTime(now: Date) {
  const [h, m] = worldTime(now).split(":")
  const hour = Number(h)
  const part = hour < 6 ? "at night" : hour < 12 ? "in the morning" : hour < 18 ? "in the afternoon" : "in the evening"
  return `${(hour + 6) % 12 || 12}:${m} ${part}`
}

/** Ethiopian calendar date, plus how many years "behind" it is (7 or 8, depending on the season). */
export function ethiopianDate(now: Date) {
  const parts = new Intl.DateTimeFormat("en-u-ca-ethiopic-nu-latn", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ""
  const world = Number(new Intl.DateTimeFormat("en-u-ca-gregory-nu-latn", { year: "numeric", timeZone: TZ }).format(now))
  const year = parseInt(get("year"), 10)
  return { text: `${get("month")} ${get("day")}, ${year}`, younger: world - year }
}
