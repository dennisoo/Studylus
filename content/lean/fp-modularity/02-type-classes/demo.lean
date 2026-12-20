inductive Alert where
  | info
  | warning
  | critical
  deriving Repr

structure Ticket where
  title : String
  daysOpen : Nat
  deriving Repr

class Priority (α : Type) where
  rank : α -> Nat

instance : Priority Alert where
  rank
    | .info => 1
    | .warning => 5
    | .critical => 10

instance : Priority Ticket where
  rank t := t.daysOpen + 2

def mostUrgent {α : Type} [Priority α] (xs : List α) : Option α :=
  match xs with
  | [] => none
  | x :: rest =>
    match mostUrgent rest with
    | none => some x
    | some best => if Priority.rank best > Priority.rank x then some best else some x

#eval mostUrgent [Alert.info, Alert.critical, Alert.warning]
#eval mostUrgent [Ticket.mk "a" 1, Ticket.mk "b" 9, Ticket.mk "c" 3]
