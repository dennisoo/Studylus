`openHours(start, end, days, begin, stop)` gets an interval of whole hours, seven day flags, and two clock hours. Return the number of open hours in the interval.
- Count start, exclude end. A backward or empty interval counts zero. Both endpoints are between 0 and a billion.
- Day zero starts at hour zero. Seven 24-hour days repeat. A false day flag closes every hour of that day.
- Begin and stop range from 0 through 23. Include begin, exclude stop. If begin exceeds stop, open both late and early hours of each enabled day. Equal endpoints open no hours.
