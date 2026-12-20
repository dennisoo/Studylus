Servers around the world write their log times with different distances from UTC. Write `to_utc(text)` so that they can be compared.

- `text` is an ISO text such as `"2026-01-01T00:30:00+02:00"`. Return the same moment in UTC, again as ISO text: `"2025-12-31T22:30:00+00:00"`.
- If the text has no distance from UTC, for example `"2026-01-01T00:30:00"`, nobody knows which moment is meant. Then return `None`.
