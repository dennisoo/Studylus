`flagReceipts events` gets named flag settings. Return the names of the flags that actually change, in event order.

- All flags begin off. Each event sets only its named flag to the given value.
- Output the name whenever its old value differs from its new value. The same name can appear several times.
- Names are exact strings; an empty name is valid. An empty stream returns an empty list.

The code below gives wrong results for some inputs. Find the bug and fix it.
