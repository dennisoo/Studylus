`missingCard known count shown limit` gets the sum of the known cards, the total number of cards, the displayed average and a bound. Return the smallest and largest possible values of the one missing card as `some (low, high)`, or `none` if no value works.

All cards have integer values. Divide the sum of all cards by `count` and round toward zero to get the display. The missing card must lie from `-limit` through `limit`. The count is positive and `limit ≤ 200`. If there is only one card, `known` is zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
