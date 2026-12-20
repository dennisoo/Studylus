Given a mask and a filling string, `shelfMask mask ink` returns the printed label inside `some`, or `none` if the strings do not fit.
- Read the mask from the left. A pair of question marks prints one literal question mark and uses no ink.
- Otherwise, a question mark prints the next unused ink character. Every other mask character prints itself.
- Use every ink character exactly once, in order. The empty mask accepts only empty ink.
