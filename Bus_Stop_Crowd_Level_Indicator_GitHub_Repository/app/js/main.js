import { loadStops, saveStops } from "./storage.js";
import { validateStop } from "./crowd.js";
import { findRoutes } from "./routes.js";
import { renderAll, renderCrowd } from "./render.js";

let stops = loadStops();
const $ = selector => document.querySelector(selector);
const makeId = () => `stop-${Date.now()}-${Math.random().toString(16).slice(2,7)}`;

function refresh() {
  saveStops(stops);
  renderAll(stops);
}

function showView(viewName) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("hidden", view.id !== viewName));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === viewName));
}

document.querySelectorAll(".nav-link").forEach(button => button.addEventListener("click", () => showView(button.dataset.view)));

$("#crowd-filter").addEventListener("change", () => renderCrowd(stops));

$("#find-route").addEventListener("click", () => {
  const from = $("#route-from").value;
  const to = $("#route-to").value;
  const routes = findRoutes(from, to);
  $("#route-results").innerHTML = routes.length
    ? routes.map(route => `<article class="route-card"><strong>${route.from} ⇄ ${route.to}</strong><p>Sample bus service: ${route.buses.join(", ")}</p><p>${route.note}</p></article>`).join("")
    : `<div class="panel empty">No demonstration route found for this pair. Try another pair of stops.</div>`;
});

$("#stop-form").addEventListener("submit", event => {
  event.preventDefault();
  const editId = $("#edit-id").value;
  const candidate = {
    id: editId || makeId(),
    name: $("#stop-name").value.trim(),
    passengers: Number($("#passengers").value),
    capacity: Number($("#capacity").value)
  };
  const validation = validateStop(candidate);
  $("#form-message").textContent = validation.message;
  if (!validation.valid) return;
  if (editId) {
    stops = stops.map(stop => stop.id === editId ? { ...stop, ...candidate } : stop);
  } else {
    stops.push(candidate);
  }
  $("#stop-form").reset();
  $("#edit-id").value = "";
  refresh();
});

$("#admin-table").addEventListener("click", event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  if (editId) {
    const stop = stops.find(item => item.id === editId);
    if (!stop) return;
    $("#edit-id").value = stop.id;
    $("#stop-name").value = stop.name;
    $("#passengers").value = stop.passengers;
    $("#capacity").value = stop.capacity;
    $("#form-message").textContent = "Editing selected stop.";
  }
  if (deleteId) {
    stops = stops.filter(item => item.id !== deleteId);
    refresh();
  }
});

$("#cancel-edit").addEventListener("click", () => {
  $("#edit-id").value = "";
  $("#form-message").textContent = "";
});

refresh();
