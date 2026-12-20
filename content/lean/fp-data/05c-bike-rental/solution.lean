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
  match b with
  | .city => 3
  | .electric _ => 5
  | .cargo kg => if kg <= 100 then 4 else 7

def Rental.price (r : Rental) : Nat :=
  let total := r.bike.hourlyRate * r.hours
  if r.member then total * 4 / 5 else total

def Rental.extend (r : Rental) (extra : Nat) : Rental :=
  { r with hours := r.hours + extra }

def Rental.canStart (r : Rental) : Bool :=
  let bikeReady :=
    match r.bike with
    | .electric battery => battery >= 20
    | _ => true
  bikeReady && r.hours > 0

def Rental.quote (r : Rental) : Option Nat :=
  if r.canStart then some r.price else none

def Bike.charge (b : Bike) : Bike :=
  match b with
  | .electric _ => .electric 100
  | other => other

def Rental.recharge (r : Rental) : Rental :=
  { r with bike := r.bike.charge }

def Rental.bestQuote (r : Rental) : Option Nat :=
  match r.quote with
  | some p => some p
  | none => r.recharge.quote
