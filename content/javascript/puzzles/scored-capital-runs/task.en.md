`nameplate(text)` returns the longest unbroken block of uppercase ASCII letters that contains at least two different letters.

- A block includes all neighboring uppercase letters; anything outside A through Z breaks it.
- Repeated letters count toward the length. For equal lengths keep the earliest qualifying block.
- Return the empty string if no block qualifies, including when the input is empty.
