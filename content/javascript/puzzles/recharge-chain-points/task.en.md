Given signed changes, `signalCredit(changes)` returns one integer credit total.

- A run is a whole block of consecutive changes of the same nonzero sign. Each run contributes its largest positive change or its most negative change, keeping the sign.
- A zero separates runs. A run immediately after one or more zeros contributes twice its normal amount. Multiple zeros do not increase that multiplier. A run at the start has normal weight.
- Add the contributions. No runs means zero. The list has at most 300 integers from −100 to 100.
