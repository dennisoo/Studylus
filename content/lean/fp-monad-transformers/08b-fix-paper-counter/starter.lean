abbrev Printer := StateT Nat (Except String)

def runPrinter {α : Type} (job : Printer α) (sheets : Nat) : Except String α × Nat :=
  match job.run sheets with
  | .ok (result, left) => (.ok result, left)
  | .error e => (.error e, sheets)

def printPage (text : String) : Printer Unit := do
  let sheets <- get
  if sheets == 0 then throw "out of paper"
  set (sheets - 1)
  if text.isEmpty then throw "jam"

def printAll : List String -> Printer Nat
  | [] => pure 0
  | text :: rest => do
    printPage text
    let others <- printAll rest
    pure (others + 1)

def printSafely : List String -> Printer Nat
  | [] => pure 0
  | text :: rest => do
    let printed <- try (do printPage text; pure 1) catch _ => pure 0
    let others <- printSafely rest
    pure (printed + others)
