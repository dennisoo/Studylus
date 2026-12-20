import Plausible
open Plausible

-- Collapses every run of equal neighbours into one value:
-- [2, 1, 1, 2, 2, 2] becomes [2, 1, 2].
def squeeze : List Nat -> List Nat
  | x :: y :: rest => if x == y then squeeze (y :: rest) else x :: squeeze (y :: rest)
  | xs => xs

-- Every value of the input must still be in the result.
#eval Testable.check (forall xs : List Nat, xs.all (fun x => (squeeze xs).contains x) = true) { randomSeed := some 1 }
