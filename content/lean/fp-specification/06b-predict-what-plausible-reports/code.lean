import Plausible
open Plausible

#eval Testable.check (forall n : Nat, n + 0 = n)
#eval Testable.check (forall xs : List Nat, xs.length = 3) { randomSeed := some 1 }
#eval Testable.check (forall n : Nat, n < 1 -> n = 5) { randomSeed := some 1 }
#eval Testable.check (forall n : Nat, n > 1000 -> n > 2000) { randomSeed := some 1 }
