import { initialStops } from "./data.js";

const STORAGE_KEY = "busCrowdIndicator.stops.v1";

export function loadStops() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialStops.map(stop => ({ ...stop }));
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialStops.map(stop => ({ ...stop }));
  } catch {
    return initialStops.map(stop => ({ ...stop }));
  }
}

export function saveStops(stops) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stops));
}

export function resetStops() {
  localStorage.removeItem(STORAGE_KEY);
  return initialStops.map(stop => ({ ...stop }));
}
