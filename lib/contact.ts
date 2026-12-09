export const LIMITS = { name: 100, email: 254, company: 200, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = keyof typeof LIMITS;
export type ContactInput = Record<Field, string>;

/** Returns the cleaned input, or an error message for the user. */
export function validate(body: unknown): ContactInput | string {
  if (!body || typeof body !== "object") return "Invalid request.";
  const raw = body as Record<string, unknown>;
  const out = {} as ContactInput;
  for (const k of Object.keys(LIMITS) as Field[]) {
    const v = raw[k] ?? "";
    if (typeof v !== "string") return `Invalid ${k}.`;
    out[k] = v.trim();
    if (out[k].length > LIMITS[k]) return `Your ${k} is too long (max ${LIMITS[k]} characters).`;
  }
  if (!out.name) return "Please add your name.";
  if (!EMAIL_RE.test(out.email)) return "Please enter a valid email address.";
  return out;
}

export const MIN_FILL_MS = 3000;

/** shortcut: stops naive form-filling bots only, add real per-IP rate limiting (e.g. Upstash) if spam gets through */
export function isBot(body: unknown): boolean {
  const raw = (body ?? {}) as Record<string, unknown>;
  return Boolean(raw.website) || typeof raw.elapsed !== "number" || raw.elapsed < MIN_FILL_MS;
}
