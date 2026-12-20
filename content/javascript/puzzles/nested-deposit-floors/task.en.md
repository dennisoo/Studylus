`minDeposit(goal, first, second)` gets a goal and two exchange rates. Return the smallest nonnegative integer deposit whose final value is at least the goal.
- Each rate is a pair: multiply by its first number, divide by its second, then round down.
- Apply the first rate, round, and only then apply the second rate. The goal can be passed; it need not be hit exactly.
- The goal is an integer from 0 through 250. All rate entries are integers from 1 through 10.

The code below gives wrong results for some inputs. Find the bug and fix it.
