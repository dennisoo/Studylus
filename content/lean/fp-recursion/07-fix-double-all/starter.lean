def doubleAll : List Nat -> List Nat
  | [] => []
  | x :: xs => 2 * x :: doubleAll (x :: xs)
