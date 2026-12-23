# Appium Automation Tests - Bus Stop Crowd Level Indicator

This folder contains Java + Appium + TestNG tests that open the Bus Stop Crowd Level Indicator website in Chrome on an Android emulator.

## Tested areas
- Dashboard KPI cards and page navigation.
- Crowd monitoring and High crowd filter.
- Supported and unsupported route searches.
- Admin add, edit and capacity validation.
- Mobile viewport and navigation.

## Prerequisites
- JDK 17 or later.
- Apache Maven 3.9+.
- Node.js is not required for these Java tests.
- Android Studio with an Android emulator, or a connected Android device.
- Android SDK Platform Tools (`adb`) available on PATH.
- Appium 2 installed globally: `npm install -g appium`.
- UiAutomator2 driver installed: `appium driver install uiautomator2`.
- Google Chrome installed in the emulator.
- A running copy of the website served over HTTP.

## Start the website
For VS Code Live Server, open the project root `index.html` on the host computer. In the Android emulator, the host computer is reachable as `10.0.2.2`. If Live Server runs on port 5500, the default URL is:

`http://10.0.2.2:5500/index.html`

If you use another port or deployed URL, edit `config/appium.properties` and set `base.url`.

## Start Appium
In a terminal:

```bash
appium
```

Default server URL: `http://127.0.0.1:4723`.

If automatic ChromeDriver download is required, start Appium with the appropriate insecure feature enabled:

```bash
appium --allow-insecure=chromedriver_autodownload
```

Use only in a local test environment.

## Run tests
From this folder:

```bash
mvn clean test
```

TestNG reports are generated under `target/surefire-reports/` and `test-output/` (depending on the Maven/TestNG runner configuration). Failure screenshots are saved under `test-output/screenshots/`.

Override the website URL without editing the properties file:

```bash
mvn clean test -Dbase.url=http://10.0.2.2:5500/index.html
```

## Notes and limitations
- These tests target the HTML element IDs and data attributes in the supplied web implementation. If your actual website uses different selectors, update the page objects in `src/test/java/com/buscrowd/pages/`.
- The tests change browser LocalStorage records. Use a dedicated test browser profile/emulator. Reset browser site data between independent runs if test data has accumulated.
- The route tests use the sample routes in the web demo. The route Tambaram–Porur is intentionally unsupported in the sample dataset.
- The project uses simulated passenger counts, not live sensor or transit data.
- Tests are source code only until run on your own emulator and website. No pass/fail result is claimed by this repository.
