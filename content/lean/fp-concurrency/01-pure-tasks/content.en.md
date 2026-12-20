## One thing after the other

This is a **bonus chapter**. It shows how programs do several things at once. You can skip it without missing anything in the other chapters.

So far, every program of this course did one thing after the other. A computer has several processor cores, though, and each of them can run a part of a program. For that, the program has to say **which parts** may run at the same time. A part that runs on its own like this is called a **thread**.

Two words are often mixed up:

- **Concurrent** means: several jobs are under way, and their steps may be mixed. One cook who stirs the soup while the bread is in the oven works concurrently.
- **Parallel** means: several jobs are really worked on at the same moment. That takes two cooks.

## Start and wait

In Lean, you start a job with `Task.spawn`. It takes a function from `Unit`, that is "what to calculate", and gives back a `Task α`:

```lean
def fib : Nat -> Nat
  | 0 => 0
  | 1 => 1
  | n + 2 => fib (n + 1) + fib n

def both (a b : Nat) : Nat :=
  let first := Task.spawn (fun _ => fib a)
  let second := Task.spawn (fun _ => fib b)
  first.get + second.get

#eval both 20 21
```

Output:

```text
17711
```

`Task.spawn` does **not** wait. It starts the calculation and gives you the task at once. You can think of the task as a ticket in a restaurant: the kitchen has begun, and you can go on. `first.get` hands in the ticket. If the result is ready, you get it. If not, you wait until it is. The result is kept, so a second `first.get` gives it without a new calculation.

Why the `fun _ =>`? Lean calculates the arguments of a function before the call. Without the `fun`, the number `fib a` would be finished before `Task.spawn` even begins, and there would be nothing left to do for the task.

```figure
{"type":"cells","alt":"A time line with six equal time slots. The main thread spawns both tasks in slot 1, waits in slots 2 to 5 and adds in slot 6. Task one calculates fib a in slots 2 to 4. Task two calculates fib b in slots 2 to 5. Both tasks are active in slots 2 to 4.","rows":[{"label":"main","items":["spawn","wait","wait","wait","wait","add"],"above":["time 1","2","3","4","5","6"]},{"label":"first","items":["","fib a","fib a","fib a","",""],"on":[1,2,3]},{"label":"second","items":["","fib b","fib b","fib b","fib b",""],"on":[1,2,3,4]}],"caption":"Both tasks work at the same time. The sum needs both results, so it has to wait for the slower one."}
```

## Start all, then wait

Here are two versions for a whole list, with a small stopwatch. `IO.monoMsNow` gives the time in milliseconds:

```lean
def fib : Nat -> Nat
  | 0 => 0
  | 1 => 1
  | n + 2 => fib (n + 1) + fib n

def oneByOne (inputs : List Nat) : List Nat :=
  inputs.map fib

def sideBySide (inputs : List Nat) : List Nat :=
  let tasks := inputs.map (fun n => Task.spawn (fun _ => fib n))
  tasks.map (fun task => task.get)

def timed (work : List Nat -> List Nat) (inputs : List Nat) : IO Unit := do
  let start <- IO.monoMsNow
  IO.println s!"{work inputs}"
  let stop <- IO.monoMsNow
  IO.println s!"{stop - start} ms"

#eval timed oneByOne [27, 27, 27, 27]
#eval timed sideBySide [27, 27, 27, 27]
```

One run on our computer gave this. Your times will be different, and they change from run to run:

```text
[196418, 196418, 196418, 196418]
954 ms
[196418, 196418, 196418, 196418]
455 ms
```

The results are the same, the time is not. Four tasks are not four times as fast here. Starting tasks and sharing the memory cost time, too.

Look at `sideBySide` again. It has two `map`, and that matters. The first one starts **all** tasks. The second one waits for them. This version is wrong in a way that you cannot see in the result:

```text
inputs.map (fun n => (Task.spawn (fun _ => fib n)).get)
```

It starts one task and waits for it, then starts the next one and waits again. There is never more than one at work.

## Why the result cannot change

In many languages, programs with threads are famous for bugs that appear once in a thousand runs. Why is this code safe?

Because `fib` is **pure**. Its result depends on its argument and on nothing else. It changes nothing that another task could see. So it does not matter when a task runs, on which core, or which one is ready first. `(Task.spawn (fun _ => e)).get` is always the value of `e`.

That is a strong statement: you can take a correct pure program, put parts of it into tasks, and it is still correct. You only have to test whether it got faster. The trouble begins when tasks share something that changes. That is lesson 4.

## Going on with a result

Often the next job needs the result of a task. You can wait with `get` and then calculate. Or you say what should happen **as soon as** it is ready:

```lean
def fib : Nat -> Nat
  | 0 => 0
  | 1 => 1
  | n + 2 => fib (n + 1) + fib n

def digits (n : Nat) : Task Nat :=
  (Task.spawn (fun _ => fib n)).map (fun x => (toString x).length)

def fibOfFib (n : Nat) : Task Nat :=
  (Task.spawn (fun _ => fib n)).bind (fun x => Task.spawn (fun _ => fib x))

#eval (digits 20).get
#eval (fibOfFib 7).get
```

Output:

```text
4
233
```

`t.map f` is a new task with the value `f x`. `t.bind f` is for an `f` that starts a task itself. You know these two shapes from the monads. Neither of them blocks: the program goes on at once. Prefer them to a task that calls `get` on another task, because a waiting task keeps a thread busy that does nothing.

## Misconceptions

- **"`Task.spawn` gives the result."** It gives a task. The result comes from `get`.
- **"More tasks are always faster."** There are only as many workers as the computer has cores, and each task has a cost. The next lesson is about that.
- **"I have to think about the order in which tasks finish."** Not for pure tasks. `get` waits for exactly the task you ask for.

## What to take away

- `Task.spawn (fun _ => e)` starts a calculation and gives a `Task α` at once. `t.get` waits for the value.
- Start **all** tasks before you wait for the first one.
- For pure functions, tasks change the time and never the result.
- `t.map f` and `t.bind f` continue with the result without blocking.
