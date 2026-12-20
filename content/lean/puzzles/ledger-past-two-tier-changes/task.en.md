`firstLedger target limit` returns the smallest order size from zero through `limit` whose credit reaches `target`. Start with one credit per unit. Add two credits at size four and two more at size six. Starting at size eight, subtract six credits once and add three credits at each size 8, 11, 14 and so on. Bonuses accumulate; the charge remains. Return `none` if no size qualifies. `limit` is at most 1,000.

The code below gives wrong results for some inputs. Find the bug and fix it.
