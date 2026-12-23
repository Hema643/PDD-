export const initialStops = [
  { id: "tambaram", name: "Tambaram", passengers: 72, capacity: 100, area: "South" },
  { id: "central", name: "Chennai Central", passengers: 86, capacity: 100, area: "Central" },
  { id: "guindy", name: "Guindy", passengers: 38, capacity: 80, area: "South" },
  { id: "velachery", name: "Velachery", passengers: 42, capacity: 90, area: "South" },
  { id: "tnagar", name: "T. Nagar", passengers: 64, capacity: 80, area: "Central" },
  { id: "porur", name: "Porur", passengers: 24, capacity: 70, area: "West" }
];

export const sampleRoutes = [
  { from: "Tambaram", to: "Guindy", buses: ["M18", "18A"], note: "Demonstration route via GST Road" },
  { from: "Guindy", to: "T. Nagar", buses: ["5E"], note: "Demonstration city route" },
  { from: "Chennai Central", to: "T. Nagar", buses: ["27B"], note: "Demonstration central route" },
  { from: "Porur", to: "Guindy", buses: ["54"], note: "Demonstration west-to-south route" },
  { from: "Velachery", to: "Tambaram", buses: ["51"], note: "Demonstration south route" }
];

export const predictionSamples = [
  { stop: "Tambaram", period: "Morning peak", estimate: 78, basis: "Sample peak-period pattern" },
  { stop: "Chennai Central", period: "Morning peak", estimate: 91, basis: "Sample peak-period pattern" },
  { stop: "Guindy", period: "Afternoon", estimate: 46, basis: "Sample afternoon pattern" },
  { stop: "T. Nagar", period: "Evening peak", estimate: 84, basis: "Sample peak-period pattern" }
];
