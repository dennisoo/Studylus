structure Card where
  balance : Nat
  blocked : Bool
  deriving Repr, BEq

def Card.canPay (c : Card) (price : Nat) : Bool :=
  sorry

def Card.pay (c : Card) (price : Nat) : Option Card :=
  sorry

def Card.payTwice (c : Card) (first second : Nat) : Option Card :=
  sorry
