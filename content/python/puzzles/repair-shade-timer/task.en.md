`recorded_samples(commands)` takes a string containing only `'p'` and `'s'`. A `'p'` command pauses recording for the next two `'s'` commands. If a pause was already in effect, replace its remaining length with two. Each `'s'` records one sample only if no pause is in effect before processing it. After processing an `'s'` during a pause, use up one paused sample. Return the number of recorded samples.

The code below gives wrong results for some inputs. Find the bug and fix it.
