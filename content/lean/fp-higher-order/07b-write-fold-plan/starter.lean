inductive Plan where
  | task (hours : Nat)
  | seq (first second : Plan)
  | par (left right : Plan)

def Plan.fold {β : Type} (task : Nat -> β) (seq : β -> β -> β) (par : β -> β -> β) : Plan -> β :=
  sorry

def Plan.duration (p : Plan) : Nat :=
  sorry

def Plan.workload (p : Plan) : Nat :=
  sorry

def Plan.taskCount (p : Plan) : Nat :=
  sorry
