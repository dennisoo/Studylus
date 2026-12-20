`risePrice(strip, fees)` gets a string of 0 to 20 letters, each "a", "b", or "c", and a matching array of rewrite prices (integers from 0 to 9). Return the lowest rewrite price for a strip with exactly one rise, or -1 if impossible. A rise is an adjacent pair whose second letter is later in the alphabet. Changing letter i to either other letter costs fees[i]; keeping it is free.

The code below gives wrong results for some inputs. Find the bug and fix it.
