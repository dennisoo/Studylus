A section is one or more numbers that stand directly next to each other. `best_section(numbers)` should return the highest sum of any section. `numbers` has at least one number, and numbers can be negative.

The function uses divide and conquer, but it is broken. For these numbers it returns 5 instead of 6:

```figure
{"type":"cells","alt":"The numbers 4, minus 1, 3, minus 9, 5. The first three are highlighted.","caption":"The best section is 4 - 1 + 3 = 6. The function splits between -1 and 3.","rows":[{"items":[4,-1,3,-9,5],"on":[0,1,2]}]}
```

Find out which sections it never looks at, and fix it. You can add a helper function. Leave `numbers` unchanged.
