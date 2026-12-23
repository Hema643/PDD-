# Bus Stop Crowd Level Indicator

## Objective
Display the crowd level at bus stops using passenger count and bus capacity.

## Crowd classification
- Low: 0–40% occupancy
- Medium: above 40% through 70%
- High: above 70%

## Main modules
1. Dashboard – summary of bus stops, passengers and occupancy.
2. Crowd analysis – calculates occupancy and displays Low, Medium or High.
3. Route finder – filters stops by route name.
4. Admin management – validates stop records before saving.
5. Data – sample bus-stop records in JSON format.

## Run the included checks
Install Node.js, open a terminal in the repository root, and run:

```bash
node tests/test-crowd-utils.js
```

These are starter logic checks, not proof that the complete website has passed all
12 project test cases. Connect the helper functions to the existing website before
treating them as full application tests.
