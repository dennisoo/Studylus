structure Parts where
  small : List Nat
  same : List Nat
  large : List Nat
  deriving Repr, BEq

def splitBy (p : Nat -> Bool) (xs : List Nat) : Prod (List Nat) (List Nat) :=
  go [] [] xs
where
  go (yes no : List Nat) : List Nat -> Prod (List Nat) (List Nat)
    | [] => (yes.reverse, no.reverse)
    | x :: rest => if p x then go (x :: yes) no rest else go yes (x :: no) rest

def splitAround (pivot : Nat) (xs : List Nat) : Parts :=
  go [] [] [] xs
where
  go (small same large : List Nat) : List Nat -> Parts
    | [] => { small := small.reverse, same := same.reverse, large := large.reverse }
    | x :: rest =>
      if x < pivot then go (x :: small) same large rest
      else if x == pivot then go small (x :: same) large rest
      else go small same (x :: large) rest

def splitAlternate {α : Type} (xs : List α) : Prod (List α) (List α) :=
  go [] [] xs
where
  go (first second : List α) : List α -> Prod (List α) (List α)
    | [] => (first.reverse, second.reverse)
    | [x] => ((x :: first).reverse, second.reverse)
    | x :: y :: rest => go (x :: first) (y :: second) rest
