def takeNext {β : Type} (queue : IO.Ref (List β)) : IO (Option β) :=
  queue.modifyGet (fun items =>
    match items with
    | [] => (none, [])
    | item :: rest => (some item, rest))

def attempt {α : Type} (job : IO α) : IO (Except String α) := do
  try
    return .ok (<- job)
  catch e =>
    return .error (toString e)

partial def worker {α : Type} (queue : IO.Ref (List (Nat × IO α)))
    (results : IO.Ref (List (Nat × Except String α))) : IO Unit := do
  match (<- takeNext queue) with
  | none => return ()
  | some (number, job) => do
    let result <- attempt job
    results.modify (fun done => (number, result) :: done)
    worker queue results

def runPool {α : Type} (workers : Nat) (jobs : List (IO α)) : IO (List (Except String α)) := do
  let numbers := List.range jobs.length
  let queue <- IO.mkRef (numbers.zip jobs)
  let results <- IO.mkRef []
  let tasks <- (List.range (max workers 1)).mapM (fun _ => IO.asTask (worker queue results) .dedicated)
  for task in tasks do
    IO.ofExcept (<- IO.wait task)
  let done <- results.get
  return numbers.filterMap (fun number => done.lookup number)
