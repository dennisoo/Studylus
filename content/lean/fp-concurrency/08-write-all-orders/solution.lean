inductive Step where
  | read
  | write (k : Nat)
  deriving Repr, BEq

inductive Who where
  | a
  | b
  deriving Repr, BEq

def interleavings {α : Type} : List α -> List α -> List (List α)
  | [], ys => [ys]
  | xs, [] => [xs]
  | x :: xs, y :: ys =>
    (interleavings xs (y :: ys)).map (fun mix => x :: mix) ++
      (interleavings (x :: xs) ys).map (fun mix => y :: mix)

def play (start : Nat) (order : List (Who × Step)) : Nat :=
  go start 0 0 order
where
  go (shared ownA ownB : Nat) : List (Who × Step) -> Nat
    | [] => shared
    | (.a, .read) :: rest => go shared shared ownB rest
    | (.b, .read) :: rest => go shared ownA shared rest
    | (.a, .write k) :: rest => go (ownA + k) ownA ownB rest
    | (.b, .write k) :: rest => go (ownB + k) ownA ownB rest

def finals (start : Nat) (xs ys : List Step) : List Nat :=
  let orders := interleavings (xs.map (fun s => (Who.a, s))) (ys.map (fun s => (Who.b, s)))
  ((orders.map (play start)).eraseDups).mergeSort

def hasRace (start : Nat) (xs ys : List Step) : Bool :=
  (finals start xs ys).length > 1
