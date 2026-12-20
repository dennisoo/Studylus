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

def broken (text : String) : IO Nat := throw (IO.userError text)

def slow (ms : UInt32) (n : Nat) : IO Nat := do
  IO.sleep ms
  return n

def takeTwice (items : List Nat) : IO (Option Nat × Option Nat × List Nat) := do
  let queue <- IO.mkRef items
  let a <- takeNext queue
  let b <- takeNext queue
  return (a, b, <- queue.get)

/-- Whether never more than `workers` jobs ran at the same time, and how many jobs were run. -/
def atMost (workers jobs : Nat) : IO (Bool × Nat) := do
  let now <- IO.mkRef 0
  let most <- IO.mkRef 0
  let total <- IO.mkRef 0
  let job : IO Unit := do
    let running <- now.modifyGet (fun n => (n + 1, n + 1))
    most.modify (fun m => max m running)
    IO.sleep 40
    total.modify (fun n => n + 1)
    now.modify (fun n => n - 1)
  let _ <- runPool workers (List.replicate jobs job)
  return ((<- most.get) <= workers, <- total.get)

def together : IO (List (Except String Bool)) := do
  let a <- IO.mkRef false
  let b <- IO.mkRef false
  runPool 2 [meet a b, meet b a]

#eval Studylus.check "outcome (takeTwice [4, 5, 6])" (outcome (takeTwice [4, 5, 6])) (.ok (some 4, some 5, [6]))
#eval Studylus.check "outcome (takeTwice [4])" (outcome (takeTwice [4])) (.ok (some 4, none, []))
#eval Studylus.check "outcome (attempt (pure 3 : IO Nat))" (outcome (attempt (pure 3 : IO Nat))) (.ok (.ok 3))
#eval Studylus.check "outcome (attempt (broken \"bad\"))" (outcome (attempt (broken "bad"))) (.ok (.error "bad"))
#eval Studylus.check "outcome (runPool 1 [pure 1, pure 2, pure 3])" (outcome (runPool 1 [pure 1, pure 2, pure 3])) (.ok [.ok 1, .ok 2, .ok 3])
#eval Studylus.check "outcome (runPool 3 [slow 300 1, slow 150 2, slow 5 3])" (outcome (runPool 3 [slow 300 1, slow 150 2, slow 5 3])) (.ok [.ok 1, .ok 2, .ok 3])
#eval Studylus.check "outcome (runPool 1 [pure 1, broken \"x\", pure 3])" (outcome (runPool 1 [pure 1, broken "x", pure 3])) (.ok [.ok 1, .error "x", .ok 3])
#eval Studylus.check "outcome (runPool 0 [pure 7])" (outcome (runPool 0 [pure 7])) (.ok [.ok 7])
#eval Studylus.check "outcome (runPool 4 ([] : List (IO Nat)))" (outcome (runPool 4 ([] : List (IO Nat)))) (.ok [])
#eval Studylus.check "outcome (atMost 2 9)" (outcome (atMost 2 9)) (.ok (true, 9))
#eval Studylus.check "outcome (atMost 1 4)" (outcome (atMost 1 4)) (.ok (true, 4))
#eval Studylus.check "outcome together" (outcome together) (.ok [.ok true, .ok true])
