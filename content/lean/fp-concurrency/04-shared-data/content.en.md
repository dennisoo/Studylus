## A value that really changes

Until now, tasks only gave results back. Sometimes they need a common value, for example a counter. For that, `IO` has **references**. A reference is a place in memory with a value that can be replaced:

```lean
def demo : IO Unit := do
  let place <- IO.mkRef 10
  let before <- place.get
  place.set (before + 5)
  place.modify (fun n => n * 2)
  IO.println s!"{before}, then {<- place.get}"

#eval demo
```

Output:

```text
10, then 30
```

This is not the state of the `State` monad, which is passed on from step to step. Here the value in memory is really overwritten, and **everybody** who has the reference sees the change, other tasks as well.

## Four tasks, one counter

Four tasks add `1` to the same counter, 1000 times each. So the counter should be at `4000`:

```lean
def count (work : IO.Ref Nat -> IO Unit) : IO Nat := do
  let counter <- IO.mkRef 0
  let tasks <- [1, 2, 3, 4].mapM (fun _ => IO.asTask (work counter))
  for task in tasks do
    IO.ofExcept (<- IO.wait task)
  counter.get

def addOften (counter : IO.Ref Nat) : IO Unit := do
  for _ in [0:1000] do
    let n <- counter.get
    counter.set (n + 1)

#eval count addOften
#eval count addOften
#eval count addOften
```

One run on our computer:

```text
1775
1559
1644
```

More than half of the work is gone, and every run gives another number. No error, no warning. What has happened?

## Lost updates

"Add one" is not one step here. It is two: **read** the value, and **write** a new one. Between the two, another task can be at work. Look at two tasks that both add one to `0`:

```figure
{"type":"cells","alt":"A time line with four steps of two tasks. Step 1: task A reads 0. Step 2: task B reads 0. Step 3: task A writes 1. Step 4: task B writes 1. The counter is 0 after step 1 and 2 and 1 after step 3 and 4. Two additions, but the counter is only 1.","rows":[{"label":"task A","items":["get: 0","","set 1",""],"above":["time 1","2","3","4"],"on":[0,2]},{"label":"task B","items":["","get: 0","","set 1"],"on":[1,3]},{"label":"counter","items":[0,0,1,1]}],"caption":"Two additions, and the counter is at 1. Task B has calculated with an old value, and its `set` overwrites the work of task A."}
```

This is called a **lost update**. It is a **race condition** because whether the result is correct depends on the order in which the tasks run their steps.

Race conditions are nasty for two reasons. They are rare when you test with little data, and they disappear when you look for them, because every change of the program changes the timing.

## One indivisible step

The repair: reading and writing must not be separated. `modify` does both **as one step**. Other tasks see the reference before it or after it, but never in between. Such a step is called **atomic**.

```lean
def count (work : IO.Ref Nat -> IO Unit) : IO Nat := do
  let counter <- IO.mkRef 0
  let tasks <- [1, 2, 3, 4].mapM (fun _ => IO.asTask (work counter))
  for task in tasks do
    IO.ofExcept (<- IO.wait task)
  counter.get

def addSafely (counter : IO.Ref Nat) : IO Unit := do
  for _ in [0:1000] do
    counter.modify (fun n => n + 1)

#eval count addSafely
```

Output:

```text
4000
```

Now it is `4000` in every run.

## Check and act

A counter is easy. Here is the same mistake in a form that is harder to see. A shop has tickets left:

```text
let left <- tickets.get
if left > 0 then
  tickets.modify (fun n => n - 1)
  ...
```

Each line is fine, and `modify` is atomic. Still, two tasks can both read `1`, both decide that there is a ticket, and both sell it. What was **checked** may no longer be true when the program **acts**.

Check and change have to be in the same atomic step, and we need to know how it went. That is what `modifyGet` is for. Its function gets the old value and gives a pair: the answer, and the new value.

```lean
def buy (tickets : IO.Ref Nat) : IO Bool :=
  tickets.modifyGet (fun left => if left > 0 then (true, left - 1) else (false, 0))

def sale : IO Unit := do
  let tickets <- IO.mkRef 2
  let buyers <- [1, 2, 3, 4, 5].mapM (fun _ => IO.asTask (buy tickets))
  let mut sold := 0
  for buyer in buyers do
    if (<- IO.ofExcept (<- IO.wait buyer)) then sold := sold + 1
  IO.println s!"sold {sold}, left {<- tickets.get}"

#eval sale
```

Output:

```text
sold 2, left 0
```

You cannot say **who** gets the two tickets. But it is always exactly two, in every possible order. That is the goal: not one fixed order, but a result that is right for all orders.

## A lock for longer work

`modify` and `modifyGet` take a **pure** function. If several actions belong together, you need a lock. A `Std.Mutex` guards a value. Inside `mutex.atomically`, you use `get`, `set` and `modify` to work with that value. Other tasks that need the same lock must wait. If your code throws an error, Lean releases the lock, but any changes you already made to the value stay in place.

```lean
import Std.Sync.Mutex

def deposit (account : Std.Mutex Nat) (amount : Nat) : IO Unit :=
  account.atomically do
    let balance <- get
    IO.sleep 5
    set (balance + amount)

def bank : IO Unit := do
  let account <- Std.Mutex.new 100
  let tasks <- [10, 20, 30].mapM (fun amount => IO.asTask (deposit account amount))
  for task in tasks do
    IO.ofExcept (<- IO.wait task)
  IO.println s!"{<- account.atomically get}"

#eval bank
```

Output:

```text
160
```

The `IO.sleep` between reading and writing would be deadly without the lock. With it, the second task has to wait in front of `atomically` until the first one is done. (`import` lines have to be at the top of the file.)

Keep the time you hold the lock short. Never call `mutex.atomically` again while you hold that same lock. Locking a `Std.Mutex` twice on the same thread without releasing it first is undefined behavior.

## Deadlock

With two locks there is a new danger. Task A takes lock 1 and then wants lock 2. Task B takes lock 2 and then wants lock 1:

```figure
{"type":"graph","alt":"Four nodes in a circle. Task A has lock 1 and waits for lock 2. Lock 2 belongs to task B. Task B waits for lock 1. Lock 1 belongs to task A. The arrows form a circle.","graphs":[{"directed":true,"edges":[["task A","lock 2","waits for"],["lock 2","task B","held by"],["task B","lock 1","waits for"],["lock 1","task A","held by"]],"on":["task A","task B"]}],"caption":"Everybody waits for somebody in the circle. Nobody can go on."}
```

Both wait for ever. This is a **deadlock**. It also depends on the timing: if A is done before B starts, nothing happens. A simple rule prevents it: **all tasks take the locks in the same order**, for example always lock 1 first. Then there is no circle. Even better is one lock that is enough.

## Misconceptions

- **"It is only one line, so it is one step."** On a reference, `modify` and `modifyGet` are atomic. A block inside `mutex.atomically` has exclusive access to the value guarded by that mutex.
- **"I ran it ten times, there is no race."** Tests can show a race. They cannot show that there is none. You have to think about all orders.
- **"Two atomic steps in a row are atomic."** No. Another task can come between them.

## What to take away

- Reading, calculating and writing back in separate steps loses updates when tasks share data.
- `modify` and `modifyGet` are atomic. Put the check and the change into the same step.
- A `Std.Mutex` makes a longer piece of work exclusive. Keep it short, and take several locks always in the same order.
- The best protection is not to share changing data at all: pure tasks that return results.
