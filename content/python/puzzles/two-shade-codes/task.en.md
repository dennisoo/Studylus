`shade(top, base)` takes two strips of colored dots and returns the colors that could be hidden to make the visible strips identical.

- A strip is a string of 0 to 80 lowercase ASCII letters. Each letter is a color.
- Hide every copy of one color on both strips, keeping the other dots in order. Only colors present on at least one original strip can be hidden.
- Return the qualifying colors once each in alphabetical order, or the empty string if none qualify.
