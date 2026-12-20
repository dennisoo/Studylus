structure Card where
  balance : Nat
  blocked : Bool
  deriving Repr, BEq

def Card.canPay (c : Card) (price : Nat) : Bool :=
  !c.blocked && price <= c.balance

def Card.pay (c : Card) (price : Nat) : Option Card :=
  if c.canPay price then some { c with balance := c.balance - price } else none

def Card.payTwice (c : Card) (first second : Nat) : Option Card :=
  match c.pay first with
  | none => none
  | some c' => c'.pay second
