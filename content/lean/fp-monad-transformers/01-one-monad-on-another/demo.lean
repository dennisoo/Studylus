structure WithState (σ : Type) (m : Type -> Type) (α : Type) where
  run : σ -> m (α × σ)

instance {σ : Type} {m : Type -> Type} [Monad m] : Monad (WithState σ m) where
  pure x := WithState.mk (fun s => pure (x, s))
  bind a f := WithState.mk (fun s => do
    let (x, s2) <- a.run s
    (f x).run s2)

def takeOne : WithState Nat (Except String) String :=
  WithState.mk (fun s => if s == 0 then .error "box is empty" else .ok ("cookie", s - 1))

def takeTwo : WithState Nat (Except String) (List String) := do
  let a <- takeOne
  let b <- takeOne
  pure [a, b]

#eval takeOne.run 2
#eval takeTwo.run 2
#eval takeTwo.run 1
