`grace(line, bells)` takes a waiting line and attendance at each bell. Return the ticket letters served, in order.

- The line contains distinct lowercase English letters, front first. Each bell is a lowercase letter naming the only ticket present, or `.` for none.
- At each bell, call only the front ticket. If present, serve it and remove it.
- On its first missed call, move that ticket to the back. On its second missed call, remove it without service.
- Stop when either the line or the bells run out. An empty input gives an empty result.

The code below gives wrong results for some inputs. Find the bug and fix it.
