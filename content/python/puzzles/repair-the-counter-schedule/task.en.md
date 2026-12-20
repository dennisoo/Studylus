`clipped_schedule_sum(start, step, count)` takes a starting value, a signed step, and a nonnegative reading count. Reading `i` is `start + i * step`, starting at index zero. For even indices, bring the reading inside `0` through `4` by replacing values beyond either limit with that limit. For odd indices, use `2` through `9`. Return the sum of the adjusted readings. `count` is at most 10^12. An empty schedule gives `0`.

The code below gives wrong results for some inputs. Find the bug and fix it.
