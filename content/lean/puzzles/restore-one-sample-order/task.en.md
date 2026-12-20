Use `sampleSwap labels checkpoint value` to find the earliest adjacent swap that makes the labels nondecreasing. After swapping, the label at zero-based index `checkpoint` must equal `value`. The two swapped labels must differ. Return the zero-based index of the first of the swapped entries, or `none` if no swap qualifies.

The code below gives wrong results for some inputs. Find the bug and fix it.
