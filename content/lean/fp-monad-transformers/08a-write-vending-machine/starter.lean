structure Vending where
  credit : Nat
  stock : List (String × Nat)
  deriving Repr, BEq

abbrev Machine := StateT Vending (Except String)

def priceOf (name : String) : Except String Nat :=
  match name with
  | "tea" => pure 50
  | "soup" => pure 80
  | "gum" => pure 20
  | _ => throw s!"unknown: {name}"

def insertCoin (coin : Nat) : Machine Unit :=
  sorry

def takeOne (name : String) : Machine Unit :=
  sorry

def buy (name : String) : Machine Nat :=
  sorry

def buyAll (names : List String) : Machine Nat :=
  sorry

def refund : Machine Nat :=
  sorry
