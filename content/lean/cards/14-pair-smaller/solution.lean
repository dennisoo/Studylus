def pairSmaller : List Nat -> List Nat -> List Nat
  | a :: left, b :: right => min a b :: pairSmaller left right
  | _, _ => []
