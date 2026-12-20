A **bag** (also called a multiset) is like a set that remembers how often a number is in it. We store a bag as a list of numbers; the order is not important. There are three operations:

- `add x b` puts one `x` into the bag `b`.
- `remove x b` takes **one** `x` out of `b`. If `b` has no `x`, nothing happens.
- `count x b` says how often `x` is in `b`.

The starter has a correct version of each: `bagAdd`, `bagRemove`, `bagCount`. The empty bag is `[]`. We do not describe the operations by their code, but by **laws** that every correct bag obeys. Write a property for each group of laws. Every property gets the operations as arguments, so that it can be tried on correct and wrong ones.

**Step 1.** `emptyLaw count x` is `true` if `count x []` is `0`: nothing is in the empty bag.

**Step 2.** `addLaws add count x y b` is `true` if both of these hold for the bag `b`:
- `count x (add x b)` is `count x b + 1`;
- if `y` is not the same number as `x`, then `count y (add x b)` is `count y b`. (For `y == x` this law demands nothing.)

**Step 3.** `removeLaws remove count x y b` is `true` if both of these hold:
- `count x (remove x b)` is `count x b - 1` (with Nat subtraction, so it stays `0` if `x` is not in `b`);
- if `y` is not the same number as `x`, then `count y (remove x b) == count y b`.

**Step 4.** `bagOk add remove count x y b` is `true` if the laws of steps 1 to 3 all hold, for these inputs. In step 1 the law is tried with the number `x`.

Each property looks at one single input `x`, `y`, `b`. The tests use wrong operations, and each one breaks at least one law: `addNoRepeat` (does not add a number that is already in the bag), `addTwoValues` (adds `x` and also `x + 1`), `removeEvery` (removes all copies of `x`), `removeFirstItem` (removes the first item, whatever it is), `countYesNo` (counts `1` if the number is in the bag, else `0`), `countOneForEmpty` (says `1` for every number in an empty bag), and `bagAdd` used as the `remove` operation. A property must say `false` where a wrong operation breaks a law for the given input, and `true` where it does not.
