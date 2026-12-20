deriving instance BEq for Except

unsafe def outcomeImpl {α : Type} (act : IO α) : Except String α :=
  match unsafeIO act with
  | .ok v => .ok v
  | .error e => .error (toString e)

/-- Runs an action and gives its result as a value, so that a test can compare it. -/
@[implemented_by outcomeImpl]
opaque outcome {α : Type} (act : IO α) : Except String α

/-- customers, tickets per customer, tickets in the shop: how many sales, tickets left, payments -/
def market (customers amount tickets : Nat) : IO (Nat × Nat × Nat) := do
  let left <- IO.mkRef tickets
  let payments <- IO.mkRef 0
  let pay : IO Unit := do
    IO.sleep 40
    payments.modify (fun n => n + 1)
  let tasks <- (List.range customers).mapM (fun _ => IO.asTask (sell pay left amount) .dedicated)
  let mut sold := 0
  for task in tasks do
    if (<- IO.ofExcept (<- IO.wait task)) then sold := sold + 1
  return (sold, <- left.get, <- payments.get)

def cardRefused : IO (String × Nat) := do
  let left <- IO.mkRef 5
  try
    let _ <- sell (throw (IO.userError "no money")) left 2
    return ("no error", <- left.get)
  catch e =>
    return (toString e, <- left.get)

def refusedWhileOthersBuy : IO Nat := do
  let left <- IO.mkRef 5
  let refused : IO Unit := do
    IO.sleep 80
    throw (IO.userError "no money")
  let first <- IO.asTask (sell refused left 2) .dedicated
  IO.sleep 20
  let second <- IO.asTask (sell (IO.sleep 5) left 3) .dedicated
  let _ <- IO.wait second
  let _ <- IO.wait first
  left.get

#eval Studylus.check "outcome (market 1 1 5)" (outcome (market 1 1 5)) (.ok (1, 4, 1))
#eval Studylus.check "outcome (market 1 3 2)" (outcome (market 1 3 2)) (.ok (0, 2, 0))
#eval Studylus.check "outcome (market 1 2 2)" (outcome (market 1 2 2)) (.ok (1, 0, 1))
#eval Studylus.check "outcome (market 5 1 3)" (outcome (market 5 1 3)) (.ok (3, 0, 3))
#eval Studylus.check "outcome (market 6 1 10)" (outcome (market 6 1 10)) (.ok (6, 4, 6))
#eval Studylus.check "outcome (market 5 3 10)" (outcome (market 5 3 10)) (.ok (3, 1, 3))
#eval Studylus.check "outcome (market 4 2 1)" (outcome (market 4 2 1)) (.ok (0, 1, 0))
#eval Studylus.check "outcome cardRefused" (outcome cardRefused) (.ok ("no money", 5))
#eval Studylus.check "outcome refusedWhileOthersBuy" (outcome refusedWhileOthersBuy) (.ok 2)
