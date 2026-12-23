# Bus Stop Crowd Level Indicator

A browser-based Bus Stop Crowd Level Indicator that helps passengers and transport administrators understand estimated crowd levels at bus stops.

## Main features
- Dashboard with bus-stop, passenger and crowd summaries.
- Crowd monitoring with occupancy percentage and Low / Medium / High classification.
- Route finder using the included demonstration route dataset.
- Basic crowd prediction using sample historical-style demonstration values.
- Admin panel to add, edit and delete stop records.
- Browser LocalStorage persistence.
- Automated unit tests for the core crowd calculation and validation functions.

## Technology
HTML5, CSS3, vanilla JavaScript (ES modules), JSON and Node.js built-in test runner.

## Run locally
1. Open this repository folder in Visual Studio Code.
2. Install the VS Code **Live Server** extension.
3. Open `index.html` in the repository root.
4. Select **Open with Live Server**.

You can also serve the folder using any static web server. No backend server or database is required.

## Demo-data notice
The included stop records and passenger counts are sample data. Crowd levels and predictions are simulated; this project does not connect to live bus GPS, ticketing systems or physical passenger sensors.

## Project structure
- `app/` contains the application source modules and data.
- `tests/` contains automated tests.
- `Test Cases/` contains the documented test scenarios.
- `Test Results/` contains report templates and sample execution instructions.
- `Documentation/` contains architecture and user guidance.
- `Vulnerability Test Results/` contains a security review checklist, not a claim of completed penetration testing.
