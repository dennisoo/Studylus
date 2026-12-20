inductive Ticket where
  | child
  | adult
  | group (people : Nat)
  deriving Repr, BEq

def Ticket.price (t : Ticket) : Nat :=
  match t with
  | .child => 5
  | .adult => 10
  | .group n => 8 * n

#eval Ticket.price .child
#eval Ticket.price (.group 3)
