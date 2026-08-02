import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function slugify(input: string) { return input.toLowerCase().trim().replace(/['"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
export function readingTime(content: string) { const words = content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length; return Math.max(1, Math.ceil(words / 220)); }
export function formatNumber(value: number) { return Intl.NumberFormat("en", { notation: value > 9999 ? "compact" : "standard" }).format(value); }
export function formatDate(value?: string | null) { if (!value) return "Unpublished"; return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value)); }
