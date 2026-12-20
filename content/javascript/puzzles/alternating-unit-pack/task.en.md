`packRest(amount, first, second)` gets a supply and two piece sizes. Return the amount left when no more pieces can be made in order.
- Make the first size, then the second size, then repeat. Stop if the next piece does not fit; never skip it to make a smaller piece.
- Amount is an integer from zero through a billion. Sizes are integers from 1 through 1000. They may be equal.
