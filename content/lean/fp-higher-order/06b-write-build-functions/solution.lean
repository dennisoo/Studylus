def adder (n : Nat) : Nat -> Nat :=
  fun x => x + n

def repeatFn (n : Nat) (f : Nat -> Nat) : Nat -> Nat :=
  match n with
  | 0 => fun x => x
  | k + 1 => fun x => f (repeatFn k f x)

def pipeline (fs : List (Nat -> Nat)) : Nat -> Nat :=
  fs.foldl (fun acc f => fun x => f (acc x)) (fun x => x)
