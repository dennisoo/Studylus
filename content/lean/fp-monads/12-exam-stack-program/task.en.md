A **stack machine** runs small programs. It has a stack of integers. A step of the machine can **change the stack** and can **fail** with an error text. In the chapter you have seen both effects on their own: state that is passed on, and `Except`. Here you build one monad that has both, by hand. This is the pattern of the next chapter, done once without help.

The starter has this type:

```lean
structure Machine (α : Type) where
  run : List Int -> Except String (α × List Int)
```

A `Machine α` takes the stack as it is now. It gives either an error text, or a result of type `α` together with the stack as it is afterwards. The **top** of the stack is the **front** of the list. The starter also has `Machine.fail msg`, a step that fails with the text `msg` and ignores the stack, and the type `Instr` of the instructions.

Build `Machine` yourself without `StateT`, `ExceptT` or `StateM`. You may use `Except` inside `Machine.run`. You may use `do`, `>>=` or a plain `match`, whatever you like, once step 1 is done.

**Step 1.** Write `instance : Monad Machine`: the two `sorry` for `pure` and `bind`.

- `pure x` gives `x` and leaves the stack as it is.
- `bind m f` runs `m` on the stack. If `m` fails, the error is the result, and `f` is never run. Otherwise `f` is run on the result of `m`, **with the stack that `m` left**.

**Step 2.** `push n` puts `n` on top of the stack. `pop` takes the top value off the stack and gives it. If the stack is empty, `pop` fails with the text `"stack is empty"`.

**Step 3.** `Instr` has these instructions. `step` runs one of them, and `exec` runs a list of them, from the front. When one fails, the rest is not run.

| instruction | what it does |
|---|---|
| `lit n` | puts `n` on the stack |
| `add`, `sub`, `mul` | takes the top value `b`, then the next value `a`, and puts `a + b`, `a - b` or `a * b` on the stack |
| `div` | like the others, with `a / b` (the tests only divide non-negative numbers). If `b` is `0`, it fails with `"division by zero"` |
| `dup` | takes the top value and puts it back **twice** |

For all two-operand instructions both values are taken off **first**. An empty stack gives `"stack is empty"` before the zero check is made.

**Step 4.** `runProgram prog` runs `exec prog` on the **empty** stack. After the program there has to be **exactly one** value on the stack, and that value is the result. If the program fails, the error is the result. If the stack is empty at the end, the error is `"program left no value"`. If there are `n` values with `n` at least `2`, the error is `"program left " ++ toString n ++ " values"`.

For example `runProgram [Instr.lit 6, Instr.lit 7, Instr.mul]` is `.ok 42`, and `runProgram [Instr.lit 1, Instr.lit 2]` is `.error "program left 2 values"`.

The tests use two small helper steps, `bump` and `failing`, to test step 1 on its own.
