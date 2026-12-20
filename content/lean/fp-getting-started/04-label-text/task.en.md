Write `label`. It takes a name and an age and returns the name, a space, and the age in round brackets.

```lean
#eval label "Ada" 36
#eval label "Bo" 7
```

These show `"Ada (36)"` and `"Bo (7)"`.

You can join strings with `++` (use `toString` to turn the number into text), or write one string with holes: `s!"... {x} ..."`.
