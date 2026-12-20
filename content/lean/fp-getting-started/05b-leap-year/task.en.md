Write `isLeapYear`. A year is a leap year when it is divisible by 4, except that years divisible by 100 are not leap years, unless they are also divisible by 400.

```lean
#eval isLeapYear 2024
#eval isLeapYear 1900
#eval isLeapYear 2000
```

These show `true`, `false` and `true`.

`year % 4 == 0` asks whether `year` is divisible by 4. Think about which cases the rule has, and in which order to ask for them.
