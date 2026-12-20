`min_patch_cost(strip)` takes a strip containing `'x'` for damage, `'.'` for clear spots, and `'#'` for hard borders. Cover every `'x'` using disjoint patches that stay on the strip and never cover `'#'`. A two-cell patch costs `2` and must cover an `'x'`. A three-cell patch costs `3`, must cover an `'x'`, and its middle cell must be `'.'`. Patches can touch. Return the lowest total cost, `-1` if no cover exists, or `0` when there is no damage.

The code below gives wrong results for some inputs. Find the bug and fix it.
