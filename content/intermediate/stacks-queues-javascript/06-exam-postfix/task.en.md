In postfix notation, an operator comes after its two values: `3 4 +` means `3 + 4`.

Write `evaluatePostfix(tokens)`. `tokens` is an array of integers and the operators `"+"`, `"-"` and `"*"`. Read it from left to right. An operator takes the two newest values that have not been used yet and replaces them with its result. The older of the two is on the left side: `[2, 8, "-"]` is `2 - 8`.

Return the final value. `tokens` is always valid and leaves exactly one value.
