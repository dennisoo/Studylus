def slowDouble (n : Nat) : IO Nat := do
  IO.sleep (if n == 1 then 60 else 5)
  if n == 3 then throw (IO.userError "three")
  return n * 2

def describe (result : Except IO.Error Nat) : String :=
  match result with
  | .ok n => s!"ok {n}"
  | .error e => s!"error {e}"

def collect (inputs : List Nat) : IO (List String) := do
  let tasks <- inputs.mapM (fun n => IO.asTask (slowDouble n))
  tasks.mapM (fun task => do return describe (<- IO.wait task))

def total (inputs : List Nat) : IO String := do
  try
    let tasks <- inputs.mapM (fun n => IO.asTask (slowDouble n))
    let mut sum := 0
    for task in tasks do
      sum := sum + (<- IO.ofExcept (<- IO.wait task))
    return s!"sum {sum}"
  catch e =>
    return s!"stopped: {e}"

def pureTask (n : Nat) : Task Nat :=
  (Task.spawn (fun _ => n + 1)).map (fun m => m * m)

#eval collect [1, 2, 3, 4]
#eval total [1, 2, 4]
#eval total [1, 3, 4]
#eval (pureTask 4).get + (pureTask 0).get
