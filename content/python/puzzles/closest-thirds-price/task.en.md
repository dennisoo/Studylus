`tune(a, u, b, v)` gets two pack sizes, a and b, and their target invoice amounts, u and v respectively. Return one integer price per item for both packs.

- Each bill equals its pack size times the chosen price. Its error is the absolute difference from that pack's target.
- Minimize the sum of both errors. Among tied prices choose the one closest to zero.
- All inputs are integers. Pack sizes are 1 through 20. Target amounts may be credits and range from −1000 to 1000. Prices may be negative.
