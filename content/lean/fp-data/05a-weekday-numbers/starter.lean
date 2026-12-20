inductive Weekday where
  | mon
  | tue
  | wed
  | thu
  | fri
  | sat
  | sun
  deriving Repr, BEq

def Weekday.number (d : Weekday) : Nat :=
  sorry

def Weekday.ofNumber (n : Nat) : Option Weekday :=
  sorry

def Weekday.isWeekend (d : Weekday) : Bool :=
  sorry

def Weekday.advance (d : Weekday) (n : Nat) : Weekday :=
  sorry
