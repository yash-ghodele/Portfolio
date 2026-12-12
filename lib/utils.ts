import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export const SITE_URL = "https://yash-ghodele.pages.dev"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Parses human-readable event/post dates (e.g. "30–31 July 2025", "4th & 5th June 2025",
 * "February 2024", "Oct 29, 2026") into a valid Date, falling back to `fallback`.
 */
export function parseHumanDate(raw: string, fallback: Date = new Date("2025-01-01")): Date {
  const direct = Date.parse(raw)
  if (!Number.isNaN(direct)) return new Date(direct)

  const cleaned = raw
    .replace(/\b\d+(st|nd|rd|th)\b/gi, "")
    .replace(/[–—&-]/g, " ")
    .trim()
  const tokens = cleaned.split(/\s+/)
  if (tokens.length >= 2) {
    const monthYear = tokens.slice(-2).join(" ")
    const parsed = Date.parse(monthYear)
    if (!Number.isNaN(parsed)) return new Date(parsed)
  }

  return fallback
}
