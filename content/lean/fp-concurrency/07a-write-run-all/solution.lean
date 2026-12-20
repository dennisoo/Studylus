def startAll {α : Type} (jobs : List (IO α)) : IO (List (Task (Except IO.Error α))) :=
  jobs.mapM (fun job => IO.asTask job .dedicated)

def waitAll {α : Type} (tasks : List (Task (Except IO.Error α))) : IO (List (Except IO.Error α)) :=
  tasks.mapM (fun task => IO.wait task)

def runAll {α : Type} (jobs : List (IO α)) : IO (List α) := do
  let tasks <- startAll jobs
  let results <- waitAll tasks
  results.mapM IO.ofExcept

def runWorking {α : Type} (jobs : List (IO α)) : IO (List α × Nat) := do
  let results <- waitAll (<- startAll jobs)
  let values := results.filterMap (fun result =>
    match result with
    | .ok v => some v
    | .error _ => none)
  return (values, results.length - values.length)
