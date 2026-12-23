# Data Dictionary

| Field | Type | Meaning |
|---|---|---|
| id | string | Unique browser-side stop identifier |
| name | string | Bus stop display name |
| passengers | integer | Demonstration passenger count |
| capacity | integer | Demonstration passenger capacity |
| area | string | Optional sample area label |

Occupancy percentage = passengers / capacity × 100.

- Low: 0–40% inclusive
- Medium: greater than 40% through 70% inclusive
- High: greater than 70%
