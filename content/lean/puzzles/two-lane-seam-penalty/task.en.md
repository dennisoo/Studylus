`laneBill rows` takes up to 100,000 rows of prices and returns the smallest possible bill.

- Each row gives the price for its left lane, the price for its right lane, and a switch fee. Choose one lane per row and pay its price.
- The first choice is free of switch fees. On later rows, changing lanes adds that row’s switch fee.
- At the end, remove the fee for the last change of lane, if there was one. Earlier fees stay on the bill.
- Return zero for no rows.
