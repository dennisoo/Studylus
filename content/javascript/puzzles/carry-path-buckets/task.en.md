Given two buckets and a list of orders, `bucketTrips(capacity, left, right, orders)` returns how many units cross the path in total.

- Each bucket holds up to capacity units. Initially they hold left and right units.
- A positive order moves water from left to right. A negative order moves it the other way. Move as many units as possible, up to the order's absolute value. No water is lost.
- Water that crosses twice counts twice. Empty orders move nothing.
- All values are integers. Capacity is 0–1000; starting amounts fit. There are at most 1000 orders of magnitude at most 1000.

The code below gives wrong results for some inputs. Find the bug and fix it.
