`standChange(legs, changes)` takes four leg lengths and possible changes. Return the zero-based index of the first change that makes the stand fit, or -1.

- Legs are front left, front right, back left, back right. Each change is [leg index, signed amount]. Try each separately on the original stand. Duplicate changes keep their list order.
- A stand fits if both back legs are strictly shorter than their own front legs, by the same amount.
- Lengths are integers from 1 to 50. There are 0 to 100 changes. Leg indices are zero-based and valid; every proposed length stays between 1 and 50.

The code below gives wrong results for some inputs. Find the bug and fix it.
