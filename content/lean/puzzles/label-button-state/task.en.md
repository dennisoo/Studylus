`buttonLabel home presses` gets a starting label and a list of button presses. It returns the displayed text after the last press.

- Start with `home`. A `none` press restores `home`.
- A press carrying a nonempty string replaces the label with that exact string. A press carrying an empty string does nothing.
- Apply all presses in order, even repeats. No presses leave the starting label unchanged.
