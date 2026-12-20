`prefixInk goal slots` takes a target and a list of signed numbers or blanks. Return pairs of prefix length and fill value, in increasing length order.

- Consider each nonempty prefix separately. Replace every blank in that prefix with the same nonnegative whole number. Its sum must then equal the target.
- If several fill values work, choose zero. Omit prefixes with no solution. An empty list gives no pairs.
- There are at most 50 slots. The target’s absolute value plus the sum of the given numbers’ absolute values is at most 100.
