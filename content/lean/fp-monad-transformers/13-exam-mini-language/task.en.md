Write an interpreter for a small language with variables, output, loops and errors. The types are in the starter:

- `Expr` has numbers, variables and sums.
- `Stmt` has the statements, see step 3.
- `Stop` is the reason why a program stops early: a message, or no fuel left.
- `World` is the state: the variables (a list of pairs, the newest in front) and the output.

The stack is `abbrev Run := ExceptT Stop (StateM World)`. So what a program has done before an error is **not** lost.

**Step 1.** `readVar x` gives the value of a variable. If there is none, it stops with `.message "unknown variable x"` (with the name).

**Step 2.** `eval e` evaluates an expression. In a sum, the left part is evaluated first.

**Step 3.** `exec fuel s` runs a statement. With fuel `0` it stops with `.outOfFuel`, whatever the statement is. Otherwise every `exec` for a part of the statement, and for the next round of a loop, gets one fuel less. (That is also what shows Lean that the recursion ends.)

| statement | what it does |
|---|---|
| `assign x e` | puts the pair of `x` and the value of `e` in front of the variables |
| `print e` | adds the value of `e` at the end of the output |
| `fail text` | stops with `.message text` |
| `seq first second` | runs `first`, then `second` |
| `whilePos x body` | as long as the value of `x` is greater than `0`: runs `body` and checks again |
| `rescue body handler` | runs `body`. If it stops with a **message**, the message is dropped and `handler` is run |

`rescue` does not catch `.outOfFuel`. If it did, a program could run on without fuel.

**Step 4.** `runProgram fuel program` runs the program in a world without variables and output. The result is a pair: first the reason to stop or `.ok ()`, and then the final world.
