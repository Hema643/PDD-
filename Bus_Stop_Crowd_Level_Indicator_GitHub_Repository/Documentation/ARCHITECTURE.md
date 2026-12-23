# System Architecture

## Application type
The current implementation is a static client-side web application.

## Layers
1. **Presentation:** `index.html` and `app/css/style.css`.
2. **Application modules:** `app/js/main.js` coordinates UI events.
3. **Business logic:** `crowd.js`, `routes.js`, `prediction.js` and `dashboard.js`.
4. **Data persistence:** `storage.js` stores editable stop records in browser LocalStorage.
5. **Sample data:** `app/js/data.js` and `app/data/stops.json`.

## Data flow
A user action is handled by `main.js`. The relevant module validates or calculates the result. The state is saved in LocalStorage and the rendering module updates the visible page.

## Limitations
No remote API, server database, live GPS feed, ticketing feed or physical crowd sensor is connected.
