`first_bracket_body(text)` takes a string with square brackets and bars. Ignore closing brackets until an opening bracket starts a candidate. Inside a candidate, brackets can nest. A bar at depth one abandons the candidate; continue looking for a new opening bracket after that bar. A bar inside nested brackets is ordinary text. Return the inside of the first completed outer pair, keeping nested brackets and their contents. Return the empty string if no candidate completes.

The code below gives wrong results for some inputs. Find the bug and fix it.
