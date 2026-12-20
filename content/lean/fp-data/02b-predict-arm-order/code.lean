inductive Ticket where
  | child
  | adult
  | group (people : Nat)

def Ticket.label (t : Ticket) : String :=
  match t with
  | .group 0 => "nobody"
  | .group 1 => "single"
  | .group _ => "group"
  | _ => "individual"

#eval (Ticket.group 0).label
#eval (Ticket.group 1).label
#eval (Ticket.group 4).label
#eval Ticket.child.label
