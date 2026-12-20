inductive Plan where
  | task (hours : Nat)
  | seq (first second : Plan)
  | par (left right : Plan)

def Plan.fold {β : Type} (task : Nat -> β) (seq : β -> β -> β) (par : β -> β -> β) : Plan -> β
  | .task h => task h
  | .seq a b => seq (a.fold task seq par) (b.fold task seq par)
  | .par a b => par (a.fold task seq par) (b.fold task seq par)

def Plan.duration (p : Plan) : Nat :=
  p.fold (fun h => h) (fun a b => a + b) (fun a b => max a b)

def Plan.workload (p : Plan) : Nat :=
  p.fold (fun h => h) (fun a b => a + b) (fun a b => a + b)

def Plan.taskCount (p : Plan) : Nat :=
  p.fold (fun _ => 1) (fun a b => a + b) (fun a b => a + b)
