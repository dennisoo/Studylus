inductive ReserveEvent where
  | add (units : Nat)
  | ask (units : Nat)
  deriving Repr, BEq

def reserveAfter (events : List ReserveEvent) : Nat :=
  events.foldl (fun level action =>
    match action with
    | .add n => min 5 (level + n)
    | .ask n => if n <= level then level - n else level) 2

#eval reserveAfter []
#eval reserveAfter [.ask 3, .add 1]
#eval reserveAfter [.add 8, .ask 5]
#eval reserveAfter [.ask 2, .ask 1, .add 4, .ask 3]
