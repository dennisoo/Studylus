`snap(values, mark)` takes integer readings and an integer marker. Return the original readings in order, but add one copy of the first reading immediately after every later reading equal to the marker.

Never insert after the first reading itself. An inserted copy does not cause another insertion. Keep repeated readings. An empty input gives an empty list.
