structure Run where
  count : Nat
  value : Nat
  deriving Repr, BEq

def repeatItem : Nat -> Nat -> List Nat
  | 0, _ => []
  | n + 1, x => x :: repeatItem n x

def decode : List Run -> List Nat
  | [] => []
  | r :: rest => repeatItem r.count r.value ++ decode rest

def encode : List Nat -> List Run
  | [] => []
  | x :: xs =>
    match encode xs with
    | [] => [Run.mk 1 x]
    | r :: rest =>
      if r.value == x then { r with count := r.count + 1 } :: rest
      else Run.mk 1 x :: r :: rest

def biggestCount : List Run -> Nat
  | [] => 0
  | r :: rest => max r.count (biggestCount rest)

def longestRun (xs : List Nat) : Nat :=
  biggestCount (encode xs)
