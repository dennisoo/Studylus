structure Order where
  item : String
  qty : Nat
  cents : Nat
  express : Bool

def Order.total (o : Order) : Nat := o.qty * o.cents

def expressRevenue (os : List Order) : Nat :=
  sorry

def bigOrderItems (os : List Order) : List String :=
  sorry

def bigUnits (os : List Order) : Nat :=
  sorry
