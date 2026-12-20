deriving instance BEq for Except

unsafe def outcomeImpl {α : Type} (act : IO α) : Except String α :=
  match unsafeIO act with
  | .ok v => .ok v
  | .error e => .error (toString e)

/-- Runs an action and gives its result as a value, so that a test can compare it. -/
@[implemented_by outcomeImpl]
opaque outcome {α : Type} (act : IO α) : Except String α

/-- Both jobs return true only if they overlap. Bound the wait by elapsed time, not sleep count. -/
def meet (mine partner : IO.Ref Bool) : IO Bool := do
  mine.set true
  let deadline := (<- IO.monoMsNow) + 2000
  while !(<- partner.get) do
    if (<- IO.monoMsNow) >= deadline then return false
    IO.sleep 10
  return true

def after (ms : UInt32) (text : String) : IO String := do
  IO.sleep ms
  return text

def broken {α : Type} (text : String) : IO α := throw (IO.userError text)

def waitTexts : IO (List String) := do
  let results <- waitAll [Task.pure (.ok 5), Task.pure (.error (IO.userError "no")), Task.pure (.ok 6)]
  return results.map (fun result =>
    match result with
    | .ok (n : Nat) => s!"ok {n}"
    | .error e => s!"error {e}")

def pair (run : List (IO Bool) -> IO (List Bool)) : IO (List Bool) := do
  let a <- IO.mkRef false
  let b <- IO.mkRef false
  run [meet a b, meet b a]

def workIsFinished : IO Bool := do
  let finished <- IO.mkRef false
  let slow : IO Nat := do
    IO.sleep 150
    finished.set true
    return 1
  try
    let _ <- runAll [broken "early", slow]
    return false
  catch _ =>
    finished.get

#eval Studylus.check "outcome (runAll [pure 3, pure 1, pure 2])" (outcome (runAll [pure 3, pure 1, pure 2])) (.ok [3, 1, 2])
#eval Studylus.check "outcome (runAll [after 60 \"a\", after 5 \"b\", after 30 \"c\"])" (outcome (runAll [after 60 "a", after 5 "b", after 30 "c"])) (.ok ["a", "b", "c"])
#eval Studylus.check "outcome (runAll ([] : List (IO Nat)))" (outcome (runAll ([] : List (IO Nat)))) (.ok [])
#eval Studylus.check "outcome (runAll [pure 1, broken \"one\", broken \"two\"])" (outcome (runAll [pure 1, broken "one", broken "two"])) (.error "one")
#eval Studylus.check "outcome (runAll [after 60 \"a\", broken \"x\"])" (outcome (runAll [after 60 "a", broken "x"])) (.error "x")
#eval Studylus.check "outcome waitTexts" (outcome waitTexts) (.ok ["ok 5", "error no", "ok 6"])
#eval Studylus.check "outcome (pair runAll)" (outcome (pair runAll)) (.ok [true, true])
#eval Studylus.check "outcome workIsFinished" (outcome workIsFinished) (.ok true)
#eval Studylus.check "outcome (runWorking [pure 4, broken \"x\", pure 6, broken \"y\", broken \"z\"])" (outcome (runWorking [pure 4, broken "x", pure 6, broken "y", broken "z"])) (.ok ([4, 6], 3))
#eval Studylus.check "outcome (runWorking ([] : List (IO Nat)))" (outcome (runWorking ([] : List (IO Nat)))) (.ok ([], 0))
#eval Studylus.check "outcome (pair (fun jobs => do return (<- runWorking jobs).1))" (outcome (pair (fun jobs => do return (<- runWorking jobs).1))) (.ok [true, true])
