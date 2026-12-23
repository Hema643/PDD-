// Finds stops belonging to a route (case-insensitive).
function findStopsByRoute(stops, routeName) {
  if (!Array.isArray(stops) || !routeName || !routeName.trim()) return [];
  const requestedRoute = routeName.trim().toLowerCase();
  return stops.filter(stop =>
    String(stop.route || "").trim().toLowerCase() === requestedRoute
  );
}

if (typeof module !== "undefined") {
  module.exports = { findStopsByRoute };
}
