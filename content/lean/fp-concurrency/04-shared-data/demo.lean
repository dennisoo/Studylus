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

def addSafely (counter : IO.Ref Nat) : IO Unit := do
  for _ in [0:1000] do
    counter.modify (fun n => n + 1)

#eval count addSafely
