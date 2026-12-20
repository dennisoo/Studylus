Use `blankHint strip value` to look for empty slots with both neighbors present. Exactly one of the two neighboring values must equal `value`. If there are no qualifying slots return `none`. For exactly one return `some (some index)` with its zero-based index. For more than one return `some none`.

The code below gives wrong results for some inputs. Find the bug and fix it.
