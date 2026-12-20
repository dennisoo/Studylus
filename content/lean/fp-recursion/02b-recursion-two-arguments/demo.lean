def addPairs : List Nat -> List Nat -> List Nat
  | x :: xs, y :: ys => (x + y) :: addPairs xs ys
  | _, _ => []

def firstN : Nat -> List Nat -> List Nat
  | 0, _ => []
  | _, [] => []
  | n + 1, x :: xs => x :: firstN n xs

#eval addPairs [1, 2, 3] [10, 20, 30]
#eval addPairs [1, 2, 3] [10]
#eval firstN 2 [5, 6, 7]
#eval firstN 9 [5, 6, 7]
