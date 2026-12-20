structure Seats where
  private mk ::
  private taken : Nat

namespace Seats

def empty : Seats := Seats.mk 0

def book? (s : Seats) (n : Nat) : Option Seats :=
  if s.taken + n <= 10 then some (Seats.mk (s.taken + n)) else none

def cancel (s : Seats) (n : Nat) : Seats := Seats.mk (s.taken - n)

def free (s : Seats) : Nat := 10 - s.taken

end Seats

def twice (s : Seats) (a b : Nat) : Option Seats :=
  match s.book? a with
  | none => none
  | some s1 => s1.book? b

def describe (o : Option Seats) : String :=
  match o with
  | none => "refused"
  | some s => toString s.free

#eval describe (Seats.empty.book? 4)
#eval describe (twice Seats.empty 4 6)
#eval describe (twice Seats.empty 4 7)
#eval toString (Seats.empty.cancel 3).free
#eval describe ((Seats.empty.book? 4).map (fun s => s.cancel 25))
