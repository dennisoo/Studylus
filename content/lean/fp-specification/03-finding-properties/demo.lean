import Plausible
open Plausible

def numDigits (n : Nat) : Nat :=
  if n < 10 then 1 else 1 + numDigits (n / 10)
termination_by n

-- A model: write the number as text and count the characters.
#eval Testable.check (forall n : Nat, numDigits n = (toString n).length)

-- A bigger input never gives a smaller answer.
def double (n : Nat) : Nat := n * 2
#eval Testable.check (forall n : Nat, double n <= double (n + 1))
