A real computer does not evaluate trees. It runs a list of simple instructions on a **stack**: a list of numbers whose *first* element is the top. In this task you translate an expression into such instructions (this is called *compiling*) and write the machine that runs them. The code defines `Expr` (numbers, sum, difference, product) and `Instr`: `push n` puts the number `n` on the stack, and `add`, `sub`, `mul` take the top two numbers off the stack and put their result back.

1. `Expr.eval e` is the value of the expression `e`.
2. `compile e` is the list of instructions for `e`. First the instructions of the left part, then those of the right part, then the instruction of the operation. For a number it is one `push`. Example: `compile (Expr.add (Expr.num 1) (Expr.num 2))` is `[Instr.push 1, Instr.push 2, Instr.add]`.
3. `step i stack` runs **one** instruction on the stack and gives the new stack, or `none` if the stack has fewer than two numbers for an operation. `push n` puts `n` on top. For `sub`, the top of the stack is the *second* operand: with the stack `[3, 10, 9]` the instruction `Instr.sub` gives `[7, 9]`, because `10 - 3 = 7`.
4. `run code stack` runs all instructions of `code`, the first one first, and gives the final stack, or `none` as soon as one step fails. `run [] stack` is `some stack`.

The last tests check the law that makes a compiler correct: running the compiled code on an empty stack leaves exactly the value of the expression, `run (compile e) [] = some [e.eval]`.

The examples use two expressions that are defined in the tests: `x1` is `2 + 3 * 4` and `x2` is `10 - (5 - 2)`. You do not have to define them.
