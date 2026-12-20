Given a list of levels and a removal width, `repairGap(levels, width)` returns the smallest possible largest step after one repair.

- Remove exactly `width` consecutive levels. Keep both original endpoints. Join the parts without changing their order.
- A step is the absolute difference between two neighboring levels in the repaired list. Only the size matters, so tied repairs give the same answer.
- The list has 3 to 50,000 integer levels between −1,000,000 and 1,000,000. The integer width is between 1 and the list length minus two.
