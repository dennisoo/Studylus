inductive Bike where
  | city
  | electric (battery : Nat)
  | cargo (kg : Nat)
  deriving Repr, BEq

structure Rental where
  bike : Bike
  hours : Nat
  member : Bool
  deriving Repr, BEq

def Bike.hourlyRate (b : Bike) : Nat :=
  sorry

def Rental.price (r : Rental) : Nat :=
  sorry

def Rental.extend (r : Rental) (extra : Nat) : Rental :=
  sorry

def Rental.canStart (r : Rental) : Bool :=
  sorry

def Rental.quote (r : Rental) : Option Nat :=
  sorry

def Bike.charge (b : Bike) : Bike :=
  sorry

def Rental.recharge (r : Rental) : Rental :=
  sorry

def Rental.bestQuote (r : Rental) : Option Nat :=
  sorry
