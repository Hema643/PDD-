# Main workflow folders for Bus Stop Crowd Level Indicator

This package contains the code folders needed by three GitHub Actions workflows:

- `selenium-tests/` – Maven project and Selenium browser tests.
- `appium-tests/` – Maven project and Appium Android Chrome test.
- `load-tests/` – k6 performance test script.
- `.github/workflows/` – the three GitHub Actions workflow YAML files.

## Upload instructions

Extract this ZIP. Upload the contents into the root of your existing GitHub repository,
keeping the folder names and paths exactly as shown. The workflow files must be placed
inside `.github/workflows/`.

The repository must already contain `index.html` at its root. The workflows start a
local Python web server to serve that page and its linked CSS/JavaScript files.

## Run

After committing, open the repository's Actions tab. Run each workflow. A green check
appears only if the real workflow jobs complete successfully.

## Important limitations

These are starter browser and load checks. Selenium and Appium verify that the page
loads and contains project-related text; they do not yet automate every project feature
or all 300 proposed test cases. The Appium test requires the Android emulator image to
include a compatible Chrome browser. Review test reports and fix any environment or
application-specific issues before reporting results.
