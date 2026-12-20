-- One random state is passed on from sample to sample, so the samples differ from each other.
-- (A fresh state for every sample would give the same first random number every time.)
def sampleRun {α : Type} (g : Gen α) (size : Nat -> Nat) : Nat -> Nat -> StdGen -> List (Option α)
  | 0, _, _ => []
  | n + 1, i, s =>
    match ReaderT.run (StateT.run g (ULift.up s)) (ULift.up (size i)) with
    | .ok (a, s') => some a :: sampleRun g size n (i + 1) s'.down
    | .error _ => none :: sampleRun g size n (i + 1) (stdNext s).2

def sampleSeed : Nat := 20240

def good (r : Receipt) : Bool := r.total == r.items.foldl (fun a b => a + b) 0

def samples : List (Option Receipt) := sampleRun genReceipt (fun i => i % 12) 60 0 (mkStdGen sampleSeed)

#eval Studylus.check "valid { items := [1, 2, 3], total := 6 }" (Receipt.valid { items := [1, 2, 3], total := 6 }) true
#eval Studylus.check "valid { items := [], total := 0 }" (Receipt.valid { items := [], total := 0 }) true
#eval Studylus.check "valid { items := [4], total := 5 }" (Receipt.valid { items := [4], total := 5 }) false
#eval Studylus.check "valid { items := [4], total := 3 }" (Receipt.valid { items := [4], total := 3 }) false
#eval Studylus.check "valid { items := [1, 2], total := 0 }" (Receipt.valid { items := [1, 2], total := 0 }) false
#eval Studylus.check "valid { items := [], total := 3 }" (Receipt.valid { items := [], total := 3 }) false
#eval Studylus.check "valid { items := [0, 3], total := 3 }" (Receipt.valid { items := [0, 3], total := 3 }) true
#eval Studylus.check "samples that failed to generate" (samples.filter (fun s => s.isNone) |>.length) 0
#eval Studylus.check "invalid samples among 60" (samples.filterMap id |>.filter (fun r => !good r) |>.length) 0
#eval Studylus.check "60 samples contain at least 10 different receipts" (decide ((samples.filterMap id).eraseDups.length >= 10)) true
#eval Studylus.check "some sample has no items" (samples.any (fun s => match s with | some r => r.items.isEmpty | none => false)) true
#eval Studylus.check "some sample has 3 or more items" (samples.any (fun s => match s with | some r => r.items.length >= 3 | none => false)) true
