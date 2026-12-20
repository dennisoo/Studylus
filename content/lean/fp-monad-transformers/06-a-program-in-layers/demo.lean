class CanSay (m : Type -> Type) where
  say : String -> m Unit

instance : CanSay (StateM (List String)) where
  say text := modify (fun lines => lines ++ [text])

instance {σ : Type} {m : Type -> Type} [Monad m] [CanSay m] : CanSay (StateT σ m) where
  say text := liftM (CanSay.say text : m Unit)

def tick {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [CanSay m] : m Unit := do
  let n <- get
  CanSay.say s!"tick {n}"
  set (n + 1)

def twice {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [CanSay m] : m Unit := do
  tick
  tick

#eval ((twice : StateT Nat (StateM (List String)) Unit).run 4).run []
