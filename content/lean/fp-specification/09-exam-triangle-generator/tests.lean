-- One random state is passed on from sample to sample, so the samples differ from each other.
-- (A fresh state for every sample would give the same first random number every time.)
def sampleRun {α : Type} (g : Gen α) (size : Nat -> Nat) : Nat -> Nat -> StdGen -> List (Option α)
  | 0, _, _ => []
  | n + 1, i, s =>
    match ReaderT.run (StateT.run g (ULift.up s)) (ULift.up (size i)) with
    | .ok (a, s') => some a :: sampleRun g size n (i + 1) s'.down
    | .error _ => none :: sampleRun g size n (i + 1) (stdNext s).2

def sampleSeed : Nat := 20240

def good (t : Triangle) : Bool := 1 <= t.a && t.a <= t.b && t.b <= t.c && t.c < t.a + t.b

def samples : List (Option Triangle) := sampleRun genTriangle (fun i => i % 15) 80 0 (mkStdGen sampleSeed)

#eval Studylus.check "valid { a := 3, b := 4, c := 5 }" (Triangle.valid { a := 3, b := 4, c := 5 }) true
#eval Studylus.check "valid { a := 1, b := 1, c := 1 }" (Triangle.valid { a := 1, b := 1, c := 1 }) true
#eval Studylus.check "valid { a := 2, b := 3, c := 4 }" (Triangle.valid { a := 2, b := 3, c := 4 }) true
#eval Studylus.check "valid { a := 3, b := 4, c := 4 }" (Triangle.valid { a := 3, b := 4, c := 4 }) true
#eval Studylus.check "valid { a := 1, b := 1, c := 2 }" (Triangle.valid { a := 1, b := 1, c := 2 }) false
#eval Studylus.check "valid { a := 2, b := 2, c := 5 }" (Triangle.valid { a := 2, b := 2, c := 5 }) false
#eval Studylus.check "valid { a := 0, b := 1, c := 1 }" (Triangle.valid { a := 0, b := 1, c := 1 }) false
#eval Studylus.check "valid { a := 4, b := 3, c := 5 }" (Triangle.valid { a := 4, b := 3, c := 5 }) false
#eval Studylus.check "valid { a := 3, b := 5, c := 4 }" (Triangle.valid { a := 3, b := 5, c := 4 }) false
#eval Studylus.check "samples that failed to generate" (samples.filter (fun s => s.isNone) |>.length) 0
#eval Studylus.check "invalid samples among 80" (samples.filterMap id |>.filter (fun t => !good t) |>.length) 0
#eval Studylus.check "80 samples contain at least 15 different triangles" (decide ((samples.filterMap id).eraseDups.length >= 15)) true
#eval Studylus.check "some sample is equilateral" (samples.any (fun s => match s with | some t => t.a == t.b && t.b == t.c | none => false)) true
#eval Studylus.check "some sample has three different sides" (samples.any (fun s => match s with | some t => t.a < t.b && t.b < t.c | none => false)) true
#eval Studylus.check "shrinkTriangle { a := 3, b := 4, c := 5 }" (shrinkTriangle { a := 3, b := 4, c := 5 }) [{ a := 2, b := 4, c := 5 }, { a := 3, b := 3, c := 5 }, { a := 3, b := 4, c := 4 }, { a := 2, b := 4, c := 4 }, { a := 3, b := 3, c := 4 }, { a := 2, b := 3, c := 4 }]
#eval Studylus.check "shrinkTriangle { a := 1, b := 1, c := 1 }" (shrinkTriangle { a := 1, b := 1, c := 1 }) ([] : List Triangle)
#eval Studylus.check "shrinkTriangle { a := 2, b := 2, c := 3 }" (shrinkTriangle { a := 2, b := 2, c := 3 }) [{ a := 2, b := 2, c := 2 }, { a := 1, b := 2, c := 2 }]
#eval Studylus.check "shrinkTriangle { a := 5, b := 5, c := 5 }" (shrinkTriangle { a := 5, b := 5, c := 5 }) [{ a := 4, b := 5, c := 5 }, { a := 4, b := 4, c := 5 }, { a := 4, b := 4, c := 4 }]
#eval Studylus.check "shrinkTriangle { a := 1, b := 5, c := 5 }" (shrinkTriangle { a := 1, b := 5, c := 5 }) [{ a := 1, b := 4, c := 4 }]
#eval Studylus.check "shrinkTriangle { a := 4, b := 4, c := 7 }" (shrinkTriangle { a := 4, b := 4, c := 7 }) [{ a := 4, b := 4, c := 6 }, { a := 3, b := 4, c := 6 }]
