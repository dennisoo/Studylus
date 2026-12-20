`slot(offers)` takes calendar offers in announcement order. Return the chosen day offset, or zero when no offer remains.

- A negative day is before today; a positive day is after today. Zero cancels all offers made so far and is not an offer.
- Choose the remaining day closest to today. At equal distance, choose the one announced most recently. Announcements may repeat. The list may be empty.
