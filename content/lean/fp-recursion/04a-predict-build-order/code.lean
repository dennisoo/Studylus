def countDown : Nat -> List Nat
  | 0 => [0]
  | n + 1 => (n + 1) :: countDown n

def countUp : Nat -> List Nat
  | 0 => [0]
  | n + 1 => countUp n ++ [n + 1]

#eval countDown 3
#eval countUp 3
#eval countDown 0
