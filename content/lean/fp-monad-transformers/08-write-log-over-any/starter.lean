structure WithLog (m : Type -> Type) (α : Type) where
  run : m (α × List String)

instance {m : Type -> Type} [Monad m] : Monad (WithLog m) where
  pure x := sorry
  bind a f := sorry

def note {m : Type -> Type} [Monad m] (text : String) : WithLog m Unit :=
  sorry

instance {m : Type -> Type} [Monad m] : MonadLift m (WithLog m) where
  monadLift step := sorry

def checkEven (n : Nat) : Except String Unit :=
  if n % 2 == 0 then pure () else throw s!"{n} is odd"

def halve (n : Nat) : WithLog (Except String) Nat :=
  sorry

def halveTimes (k n : Nat) : WithLog (Except String) Nat :=
  sorry
