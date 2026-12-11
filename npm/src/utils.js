import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function truncate(str, length = 50) {
  if (!str) return "";
  return str.length > length ? str.slice(0, length) + "..." : str;
}

function isISO(value) {
  return /^\d{4}-\d{2}-\d{2}/.test(value);
}

export function formatDate(value) {
  if (!value) return "";
  if (!isISO(value)) return value;
  // JavaScript reads "YYYY-MM-DD" as UTC midnight, which is the previous day
  // west of UTC. Without an offset, a date-time is read as local time.
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  return date.toLocaleDateString();
}

export function formatDateTime(value) {
  if (!value) return "";
  if (!isISO(value)) return value;
  return new Date(value).toLocaleString();
}

export function formatTime(value) {
  if (!value) return "";
  if (!isISO(value)) return value;
  return new Date(value).toLocaleTimeString();
}

export function csrfToken() {
  if (typeof document === "undefined") return "";

  return document.querySelector('meta[name="csrf-token"]')?.content ?? "";
}
