class Console (m : Type -> Type) where
  say : String -> m Unit
  ask : m (Option String)

structure Script where
  input : List String
  output : List String
  deriving Repr, BEq

instance : Console (StateM Script) where
  say text := modify (fun s => { s with output := s.output ++ [text] })
  ask := do
    let s <- get
    match s.input with
    | [] => pure none
    | line :: rest =>
      set { s with input := rest }
      pure (some line)

instance {σ : Type} {m : Type -> Type} [Monad m] [Console m] : Console (StateT σ m) where
  say text := liftM (Console.say text : m Unit)
  ask := liftM (Console.ask : m (Option String))

def askNumber {m : Type -> Type} [Monad m] [Console m] : Nat -> m (Option Nat)
  | 0 => pure none
  | tries + 1 => do
    let some line <- Console.ask | pure none
    match line.toNat? with
    | some n => pure (some n)
    | none => do
      Console.say s!"{line} is not a number"
      askNumber tries

def addRounds {m : Type -> Type} [Monad m] [Console m] [MonadStateOf Nat m] : Nat -> m Unit
  | 0 => pure ()
  | rounds + 1 => do
    match (<- askNumber 2) with
    | some n => do
      modify (fun total => total + n)
      Console.say s!"total {<- get}"
    | none => Console.say "skipped"
    addRounds rounds
