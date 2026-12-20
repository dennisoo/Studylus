## Three ways to attack a problem

Some problems are too big to solve in one go. Over time, people found a few strategies that work again and again. Three of them are worth knowing by name.

## Greedy: take the best right now

You have one room and many requests for meetings. How do you fit in as many meetings as possible? Look at them in the order in which they **end**. Take each one that starts after the last chosen one has ended:

```figure
{"type":"cells","alt":"Five meetings sorted by their end. 10 to 11 is taken. 9 to 12 overlaps. 11 to 13 is taken. 12 to 14 overlaps. 13 to 15 is taken.","caption":"The numbers are hours. A meeting that ends early leaves the most time for the others.","rows":[{"label":"10 to 11","items":[" ","●"," "," "," "," "],"on":[1],"above":[9,10,11,12,13,14],"note":"take it"},{"label":"9 to 12","items":["●","●","●"," "," "," "],"note":"overlaps, skip it"},{"label":"11 to 13","items":[" "," ","●","●"," "," "],"on":[2,3],"note":"take it"},{"label":"12 to 14","items":[" "," "," ","●","●"," "],"note":"overlaps, skip it"},{"label":"13 to 15","items":[" "," "," "," ","●","●"],"on":[4,5],"note":"take it"}]}
```

A **greedy** algorithm takes what looks best right now and never changes its mind. That makes it short and fast. For the meetings, it can be proven that the result is always the best possible.

But greedy does not work for every problem. To pay 6 with coins of 1, 3 and 4, always taking the largest coin gives 4 + 1 + 1. The best answer is 3 + 3. So before you trust a greedy idea, try to find an example where it fails.

## Divide and conquer: split, solve, combine

**Divide and conquer** works in three steps:

- **Divide:** split the problem into smaller ones of the same kind.
- **Conquer:** solve each of them, usually with recursion. A very small problem is solved directly.
- **Combine:** build the answer from the partial answers.

Merge sort is the classic example. Here is a smaller one: how do you calculate 3 to the power of 8? Multiplying 3 by itself step by step takes 7 multiplications. If you halve the exponent instead, 3 are enough:

```figure
{"type":"cells","alt":"From 3 to the power of 1, each step multiplies the number by itself. 3, 9, 81, 6561 are the powers 1, 2, 4 and 8.","caption":"Each number is the one before it times itself. The small numbers are the exponents.","rows":[{"items":[3,9,81,6561],"above":[1,2,4,8],"on":[3]}]}
```

It pays off when the parts are much smaller and combining them is cheap. For an exponent of 1000, halving needs fewer than 20 multiplications instead of 999.

## Backtracking: try, and take it back

You have the numbers 3, 4 and 2. Which of them add up to 5? For each number there are two choices: take it or leave it. **Backtracking** follows one choice as far as possible. If it leads nowhere, it takes the last choice back and tries the other one:

```figure
{"type":"tree","alt":"A tree of sums. Start at 0. Left means take the next number, right means leave it. Taking 3 and then 4 gives 7, which is too much, so this branch ends. Taking 3, leaving 4 and taking 2 gives 5.","caption":"Each node shows the sum so far. Left: take the next number. Right: leave it. At the dashed nodes, the sum is already too large. After 7, the search does not even look at the 2.","trees":[{"root":[0,["3","7",["3#b","5","3#c"]],["0#b",["4","6","4#b"],["0#c","2","0#d"]]],"on":["3","3#b","5"],"dim":["7","6"]}]}
```

This is a depth-first search through all choices. Each step has the same three parts: **choose**, go on with the rest, and **undo** the choice.

Backtracking finds every solution, but the number of choices can explode: each further number can double the work. So stop a branch as soon as it cannot succeed anymore. This is called **pruning**.

## Sliding window: reuse the last result

This one is a trick for sections of neighbours. Which 3 neighbours have the highest sum? You could add up every group of 3 from scratch. But two groups next to each other share almost all of their numbers. So keep the sum and **slide** the window: add the number that comes in, subtract the one that drops out.

```figure
{"type":"cells","alt":"The numbers 2, 5, 1, 8, 3. A window of three moves to the right. The sums are 8, 14 and 12.","caption":"Each step needs one addition and one subtraction, no matter how wide the window is.","rows":[{"items":[2,5,1,8,3],"on":[0,1,2],"note":"2 + 5 + 1 = 8"},{"items":[2,5,1,8,3],"on":[1,2,3],"note":"8 + 8 - 2 = 14"},{"items":[2,5,1,8,3],"on":[2,3,4],"note":"14 + 3 - 5 = 12"}]}
```

The window can also change its size: let it grow at the right end, and shrink it from the left while it breaks a rule.

## Which one fits?

- Can you show that the best next step is always part of a best solution? Use **greedy**.
- Does the problem split into independent parts of the same kind? Use **divide and conquer**.
- Do you need all solutions, or one that follows strict rules such as in a sudoku? Use **backtracking**.
- Do you need the best section of neighbours? Try a **sliding window**.
- Do the same smaller problems appear again and again? Then solve each one only once. This is **dynamic programming**, the next topic.
