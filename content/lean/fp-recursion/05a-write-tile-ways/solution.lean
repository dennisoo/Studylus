def tileWays : Nat -> Nat
  | 0 => 1
  | 1 => 1
  | n + 2 => tileWays (n + 1) + tileWays n
