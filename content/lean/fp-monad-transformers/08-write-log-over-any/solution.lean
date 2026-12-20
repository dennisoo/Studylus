structure WithLog (m : Type -> Type) (α : Type) where
  run : m (α × List String)

instance {m : Type -> Type} [Monad m] : Monad (WithLog m) where
  pure x := WithLog.mk (pure (x, []))
  bind a f := WithLog.mk (do
    let (x, first) <- a.run
    let (y, second) <- (f x).run
    pure (y, first ++ second))

def note {m : Type -> Type} [Monad m] (text : String) : WithLog m Unit :=
  WithLog.mk (pure ((), [text]))

instance {m : Type -> Type} [Monad m] : MonadLift m (WithLog m) where
  monadLift step := WithLog.mk (do
    let x <- step
    pure (x, []))

def checkEven (n : Nat) : Except String Unit :=
  if n % 2 == 0 then pure () else throw s!"{n} is odd"

def halve (n : Nat) : WithLog (Except String) Nat := do
  note s!"halve {n}"
  checkEven n
  pure (n / 2)

def halveTimes : Nat -> Nat -> WithLog (Except String) Nat
  | 0, n => pure n
  | k + 1, n => do
    let half <- halve n
    halveTimes k half
