import { crowdLevel, occupancyPercent } from "./crowd.js";
import { dashboardSummary, busiestStops } from "./dashboard.js";
import { getPredictions } from "./prediction.js";

const $ = selector => document.querySelector(selector);
const safe = value => String(value).replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));

export function renderAll(stops) {
  renderDashboard(stops);
  renderCrowd(stops);
  renderAdmin(stops);
  renderPredictions();
  fillRouteOptions(stops);
}

function renderDashboard(stops) {
  const summary = dashboardSummary(stops);
  $("#kpis").innerHTML = [
    ["Monitored stops", summary.totalStops, "Registered demonstration stops"],
    ["Passengers", summary.passengers, "Sample passenger count"],
    ["Average occupancy", `${summary.averageOccupancy.toFixed(1)}%`, "Across total capacity"],
    ["High-crowd stops", summary.highCrowdStops, "Above 70% occupancy"]
  ].map(([label, value, note]) => `<article class="kpi"><small>${label}</small><strong>${value}</strong><span>${note}</span></article>`).join("");

  $("#traffic-chart").innerHTML = stops.map(stop => {
    const width = summary.passengers ? Math.max(3, Number(stop.passengers) / Math.max(...stops.map(s => Number(s.passengers)), 1) * 100) : 0;
    return `<div class="bar-row"><span>${safe(stop.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div><b>${stop.passengers}</b></div>`;
  }).join("") || `<p class="empty">No stop records available.</p>`;

  $("#busy-stops").innerHTML = busiestStops(stops).map(stop => {
    const pct = occupancyPercent(Number(stop.passengers), Number(stop.capacity));
    return `<div class="bar-row"><span>${safe(stop.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.min(pct,100)}%"></div></div><b>${pct.toFixed(0)}%</b></div>`;
  }).join("") || `<p class="empty">No stop records available.</p>`;
}

function crowdRows(stops) {
  return stops.map(stop => {
    const pct = occupancyPercent(Number(stop.passengers), Number(stop.capacity));
    const level = crowdLevel(Number(stop.passengers), Number(stop.capacity));
    return `<tr><td>${safe(stop.name)}</td><td>${stop.passengers}</td><td>${stop.capacity}</td><td>${pct.toFixed(1)}%</td><td><span class="pill ${level}">${level}</span></td></tr>`;
  }).join("");
}

export function renderCrowd(stops) {
  const filter = $("#crowd-filter").value;
  const filtered = filter === "All" ? stops : stops.filter(s => crowdLevel(Number(s.passengers), Number(s.capacity)) === filter);
  $("#crowd-table").innerHTML = `<table class="data-table"><thead><tr><th>Bus stop</th><th>Passengers</th><th>Capacity</th><th>Occupancy</th><th>Crowd level</th></tr></thead><tbody>${crowdRows(filtered)}</tbody></table>${filtered.length ? "" : `<p class="empty">No stops match this filter.</p>`}`;
}

function renderAdmin(stops) {
  $("#admin-table").innerHTML = `<table class="data-table"><thead><tr><th>Stop</th><th>Passengers</th><th>Capacity</th><th>Actions</th></tr></thead><tbody>${stops.map(s => `<tr><td>${safe(s.name)}</td><td>${s.passengers}</td><td>${s.capacity}</td><td><button class="small-btn" data-edit="${safe(s.id)}">Edit</button><button class="small-btn" data-delete="${safe(s.id)}">Delete</button></td></tr>`).join("")}</tbody></table>`;
}

function renderPredictions() {
  $("#prediction-cards").innerHTML = getPredictions().map(p => `<article class="kpi"><small>${safe(p.stop)} · ${safe(p.period)}</small><strong>${p.estimate}%</strong><span><span class="pill ${p.level}">${p.level}</span> · ${safe(p.basis)}</span></article>`).join("");
}

function fillRouteOptions(stops) {
  const options = stops.map(s => `<option value="${safe(s.name)}">${safe(s.name)}</option>`).join("");
  const from = $("#route-from"), to = $("#route-to");
  const oldFrom = from.value, oldTo = to.value;
  from.innerHTML = options; to.innerHTML = options;
  if (stops.some(s => s.name === oldFrom)) from.value = oldFrom;
  if (stops.some(s => s.name === oldTo)) to.value = oldTo;
  if (stops.length > 1 && from.value === to.value) to.selectedIndex = 1;
}
