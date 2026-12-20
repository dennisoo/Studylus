## The same question again and again

You climb a staircase and take 1 or 2 steps at a time. In how many ways can you reach step 4?

Think about your last move. It starts on step 3 or on step 2. So the answer is the number of ways to reach step 3 **plus** the number of ways to reach step 2. There is one way to reach step 1, and one way to be at step 0: you don't move.

This is a recursive solution, and it works. But look at all the calls:

```figure
{"type":"tree","alt":"The calls of ways(4). It calls ways(3) and ways(2). ways(3) calls ways(2) and ways(1). Both ways(2) call ways(1) and ways(0).","caption":"Each node is one call, `4` stands for `ways(4)`. `ways(2)` is calculated twice, with everything below it.","trees":[{"root":["4",["3",["2","1","0"],"1#b"],["2#b","1#c","0#b"]],"on":["2","2#b"]}]}
```

With 4 steps this does no harm. But the repeated work grows extremely fast: `ways(40)` already needs more than 300 million calls. And yet there are only 41 different questions, from `ways(0)` to `ways(40)`.

**Dynamic programming** means: solve every smaller problem **once**, store the answer, and reuse it.

## Top-down: remember the answers

The first way keeps the recursion and adds a notebook, often called **memo**. Before you calculate, look into the notebook. After you calculate, write the answer down. This is called **memoization**.

```figure
{"type":"tree","alt":"The calls of ways(4) with a memo. The second ways(2) finds its answer in the memo and makes no further calls.","caption":"The second `ways(2)` only looks up the answer.","trees":[{"root":["4",["3",["2","1","0"],"1#b"],"2#b"],"on":["2#b"],"labels":{"2#b":"from memo"}}]}
```

```figure
{"type":"lines","alt":"Number of additions for 1 to 10 steps. Without a memo it rises faster and faster up to 88. With a memo it grows evenly up to 9.","xLabel":"steps of the staircase","yLabel":"additions","lines":[{"label":"no memo","values":[0,1,2,4,7,12,20,33,54,88]},{"label":"with memo","values":[0,1,2,3,4,5,6,7,8,9],"on":true}]}
```

With a memo, the work grows only as fast as the staircase: **O(n)**.

## Bottom-up: fill a table

The second way needs no recursion. Start with the smallest problem and work your way up. Each cell of the table uses cells that are already filled:

```figure
{"type":"cells","alt":"A table for the steps 0 to 4. It is filled from left to right: first 1, 1, then 2, then 3, then 5.","caption":"Each new cell is the sum of the two cells before it.","rows":[{"label":"start","items":[1,1," "," "," "],"above":[0,1,2,3,4],"dim":[2,3,4]},{"label":"step 2","items":[1,1,2," "," "],"on":[2],"dim":[3,4],"note":"1 + 1"},{"label":"step 3","items":[1,1,2,3," "],"on":[3],"dim":[4],"note":"1 + 2"},{"label":"step 4","items":[1,1,2,3,5],"on":[4],"note":"2 + 3"}]}
```

Both ways start with the same three questions:

- **What does one answer stand for?** Here: the number of ways to reach step `n`.
- **How do you get it from smaller answers?** Here: add the answers for `n - 1` and `n - 2`.
- **Which answers do you know right away?** Here: steps 0 and 1.

## Tables with two directions

Often one number is not enough to describe the smaller problem. A robot starts at the top left of a grid and only moves right or down. How many paths lead to each square? Its position has a row and a column, so the table has both too:

```figure
{"type":"cells","alt":"A table with 3 rows and 4 columns. Row 0: 1, 1, 1, 1. Row 1: 1, 2, 3, 4. Row 2: 1, 3, 6, 10.","caption":"The robot reaches the last square from above (4 paths) or from the left (6 paths). Together that is 10.","rows":[{"label":"row 0","items":[1,1,1,1],"above":[0,1,2,3]},{"label":"row 1","items":[1,2,3,4],"on":[3]},{"label":"row 2","items":[1,3,6,10],"on":[2,3]}]}
```

The work is the number of cells times the work for one cell. This table has `rows * columns` cells, and each one needs at most one addition.

## When does it help?

Two things have to come together:

- The **same smaller problems** appear again and again. Otherwise there is nothing to reuse.
- The answer can be **built from the answers of smaller problems**.

The strategies from *Algorithm strategies* are easy to confuse with it:

- **Divide and conquer** also splits a problem into smaller ones, but they do not overlap. Merge sort is an example: its two halves have no part in common.
- A **greedy** algorithm takes what looks best right now and never looks back. That is fast, but not always right. With coins of 1, 3 and 4, it pays 6 as 4 + 1 + 1. The best answer is 3 + 3.
- **Backtracking** tries a choice, goes on, and takes the choice back when it leads nowhere. It fits when you have to find the solutions themselves, such as placing queens on a chessboard so that none attacks another. It can take very long.
