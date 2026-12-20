`switchCrosses board lit` takes a rectangular Boolean board and a target number of lights. Return how many choices of a crossing cell leave exactly that many lights on within its row and column.

- True means on. For each choice, start with the original board. Flip every cell in its row, then every cell in its column. The crossing cell flips twice.
- Count only lights in the chosen row or column, counting the crossing cell once. Choices are separate even if their totals match.
- Each dimension is at most 40. An empty board or empty rows give zero.
