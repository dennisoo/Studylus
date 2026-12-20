`seam(a, b, keep)` returns two cut positions for lists of positive box weights. A cut is the number of boxes taken from the start.

- Take at least `keep` boxes from each list. Minimize the absolute difference between the combined weight taken and the combined weight left.
- On a tie take fewer boxes in total; then take fewer from `a`. Return (count from a, count from b).
- Each list has at most 50,000 boxes. The shared minimum is between zero and the shorter length. Equal weights are separate boxes. Empty lists allow only a zero cut on their side.
