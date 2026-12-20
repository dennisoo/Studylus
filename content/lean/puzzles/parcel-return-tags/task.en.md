Use `parcelTags events` to report (parcel ID, tag) when a parcel starts waiting. In a true event the parcel arrives. Ignore it if that ID already waits. Otherwise assign the smallest nonnegative tag not used by a waiting parcel. In a false event the parcel departs; free its tag only if that parcel is waiting. Unknown departures do nothing. Return reports in event order.

The code below gives wrong results for some inputs. Find the bug and fix it.
