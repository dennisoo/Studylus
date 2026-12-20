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
  match d with
  | .mon => 1
  | .tue => 2
  | .wed => 3
  | .thu => 4
  | .fri => 5
  | .sat => 6
  | .sun => 7

def Weekday.ofNumber (n : Nat) : Option Weekday :=
  match n with
  | 1 => some .mon
  | 2 => some .tue
  | 3 => some .wed
  | 4 => some .thu
  | 5 => some .fri
  | 6 => some .sat
  | 7 => some .sun
  | _ => none

def Weekday.isWeekend (d : Weekday) : Bool :=
  d == .sat || d == .sun

def Weekday.advance (d : Weekday) (n : Nat) : Weekday :=
  match Weekday.ofNumber ((d.number - 1 + n) % 7 + 1) with
  | some w => w
  | none => d
