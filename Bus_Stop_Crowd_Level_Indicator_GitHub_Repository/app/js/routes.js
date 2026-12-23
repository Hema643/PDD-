import { sampleRoutes } from "./data.js";

export function findRoutes(from, to) {
  if (!from || !to || from === to) return [];
  return sampleRoutes.filter(route =>
    (route.from === from && route.to === to) ||
    (route.from === to && route.to === from)
  );
}
