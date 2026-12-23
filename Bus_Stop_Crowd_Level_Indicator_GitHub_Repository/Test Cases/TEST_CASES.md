# Test Cases

| ID | Test | Expected result |
|---|---|---|
| TC01 | Open root website | Dashboard loads without a fatal JavaScript error |
| TC02 | Add a new stop with valid values | Stop appears in admin and crowd views |
| TC03 | Update passenger count | Updated count and occupancy are displayed |
| TC04 | Enter 18 passengers / 60 capacity | 30%, Low |
| TC05 | Enter 42 passengers / 60 capacity | 70%, Medium |
| TC06 | Enter 75 passengers / 80 capacity | 93.75%, High |
| TC07 | Search Tambaram to Guindy | Demonstration route is returned |
| TC08 | Search unsupported route pair | No route result is shown |
| TC09 | Add or update a stop | Dashboard summary reflects updated records |
| TC10 | Reload after saving a stop | Browser LocalStorage restores the record |
| TC11 | Enter passengers greater than capacity | Record is rejected with validation message |
| TC12 | Select Low, Medium or High filter | Only matching crowd-level rows are shown |

## Execution note
Run the automated tests with `npm test` from the repository root. Browser-only scenarios TC01–TC03, TC09, TC10 and TC12 should also be manually verified in the browser. Record actual outcomes in the report; do not mark tests passed without execution.
