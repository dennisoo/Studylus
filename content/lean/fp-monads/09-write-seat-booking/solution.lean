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
  match theatre.find? (fun r => r.name == name) with
  | some r => pure r
  | none => throw ("unknown row: " ++ name)

def readSeat (text : String) : Except String Nat :=
  match text.toNat? with
  | some n => pure n
  | none => throw ("not a seat number: " ++ text)

def book (taken : List (String × Nat)) (rowName seatText : String) : Except String Booking := do
  let row <- findRow rowName
  let n <- readSeat seatText
  if n < 1 || n > row.seats then
    throw ("no seat " ++ toString n ++ " in row " ++ row.name)
  if taken.contains (row.name, n) then
    throw ("seat " ++ toString n ++ " in row " ++ row.name ++ " is taken")
  pure (Booking.mk row.name n row.price)
