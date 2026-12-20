structure Row where
  name : String
  seats : Nat
  price : Nat
  deriving Repr, BEq

structure Booking where
  row : String
  seat : Nat
  price : Nat
  deriving Repr, BEq

def theatre : List Row :=
  [Row.mk "stalls" 10 30, Row.mk "circle" 6 45, Row.mk "box" 2 80]

def findRow (name : String) : Except String Row :=
  sorry

def readSeat (text : String) : Except String Nat :=
  sorry

def book (taken : List (String × Nat)) (rowName seatText : String) : Except String Booking :=
  sorry
