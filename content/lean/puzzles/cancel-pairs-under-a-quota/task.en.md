`bestCancellation cards quota` returns the largest possible sum of the remaining card scores. Each card gives a label and a signed score. In one cancellation remove two currently adjacent cards with equal labels. New neighbors may cancel later. Make at most `quota` cancellations, and stop early if that gives a better result. There are at most 14 cards, and the quota is at most seven.

The code below gives wrong results for some inputs. Find the bug and fix it.
