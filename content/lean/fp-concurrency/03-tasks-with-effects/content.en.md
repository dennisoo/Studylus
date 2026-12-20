## Waiting is a waste

Many programs do not calculate much. They **wait**: for a file, for a web server, for a person. While one action waits, the next one could start already. `Task.spawn` is for pure functions. For an action in `IO` there is `IO.asTask`:

```text
IO.asTask : IO α -> BaseIO (Task (Except IO.Error α))
```

The type says three things:

- Starting a task is itself an action. You need `<-` to get the task. (`BaseIO` is `IO` without errors, and Lean lifts it into `IO`.)
- The result is a `Task`, as before.
- In the task is an `Except`. The action may fail, and the error has to go somewhere.

`IO.wait task` waits for a task and gives its result. `IO.ofExcept` turns an `Except` back into an action that gives the value or throws the error.

Here `fetch` stands for something slow. `IO.sleep 200` waits 200 milliseconds:

```lean
def fetch (name : String) : IO String := do
  IO.sleep 200
  return name.toUpper

def oneByOne (names : List String) : IO (List String) :=
  names.mapM fetch

def sideBySide (names : List String) : IO (List String) := do
  let tasks <- names.mapM (fun name => IO.asTask (fetch name))
  tasks.mapM (fun task => do IO.ofExcept (<- IO.wait task))

def timed (work : IO (List String)) : IO Unit := do
  let start <- IO.monoMsNow
  let results <- work
  let stop <- IO.monoMsNow
  IO.println s!"{results} after {stop - start} ms"

#eval timed (oneByOne ["a", "b", "c"])
#eval timed (sideBySide ["a", "b", "c"])
```

One run on our computer:

```text
[A, B, C] after 614 ms
[A, B, C] after 206 ms
```

Three times 200 milliseconds in a row, or three times 200 milliseconds at the same time. `sideBySide` has the same shape as in lesson 1: the first line starts **all**, the second line waits for all. And the results are in the order of the names, because we wait in this order.

## Errors in a task

What happens if an action in a task fails? You might never notice. Here `IO.userError` turns a message into an `IO.Error` that `risky` throws when the input is zero.

```lean
def risky (n : Nat) : IO Nat := do
  if n == 0 then throw (IO.userError "zero is not allowed")
  return 100 / n

def ignored : IO Unit := do
  let _ <- IO.asTask (risky 0)
  IO.println "all fine?"

def looked : IO Unit := do
  let task <- IO.asTask (risky 0)
  match (<- IO.wait task) with
  | .ok n => IO.println s!"result {n}"
  | .error e => IO.println s!"failed: {e}"

#eval ignored
#eval looked
```

Output:

```text
all fine?
failed: zero is not allowed
```

`ignored` starts the task and never asks for its result. The error is in the `Except`, and nobody reads it. So: **wait for every task you start**, and do something with the error, either with `match` or with `IO.ofExcept`, which throws it again in your own thread.

If some jobs may fail and you want the others, wait for all of them first, and look at the errors then. If you throw at the first error, the rest of your function is not run, but the other tasks are still working.

## Nobody knows the order

Within one task, the lines run from top to bottom. **Between** two tasks there is no fixed order:

```text
task one:    a1   a2   a3
task two:    b1   b2   b3

possible:    a1 b1 a2 b2 a3 b3
possible:    b1 b2 a1 b3 a2 a3
possible:    a1 a2 a3 b1 b2 b3
```

Each of these orders, and many more, can happen, and the next run may use another one. Only waiting creates an order: everything in a task has happened when `IO.wait` gives back its result.

So do not let tasks print directly. The lines come in an order that nobody can predict. In Studylus they are not even shown: `#eval` collects the text that its own thread prints, not the text of other tasks. Let each task **return** its result, and print in the main thread, after waiting. That makes the program easier to test, too.

## Many tasks that wait

Lean runs tasks on a pool of threads, by default about as many as the computer has cores. That is right for calculations. But a task that sleeps or waits for the network blocks its thread, and other tasks may have to wait for a free one. Such a task can get a thread of its own:

```text
let task <- IO.asTask (fetch name) .dedicated
```

The second argument is the priority, and `.dedicated` means: a separate thread. Use it for tasks that wait for a long time or that wait for **each other**.

## Misconceptions

- **"`IO.asTask act` is like running `act`."** It starts it and goes on. When the next line runs, `act` has perhaps not even begun.
- **"An error in a task stops the program."** It does not. It sits in the result until somebody looks.
- **"When the main program is done, the tasks are done."** Not if you did not wait for them.
- **"It worked in this order ten times, so this is the order."** The order is not promised. Only `IO.wait` gives one.

## What to take away

- `let task <- IO.asTask act` starts an action. `IO.wait task` waits and gives an `Except`.
- Start all first, then wait for all. Look at every result, or errors are lost.
- Between tasks there is no order except the one that waiting creates.
- Let tasks return values instead of printing. Use `.dedicated` for tasks that mostly wait.
