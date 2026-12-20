structure Reader (ρ α : Type) where
  run : ρ -> α

instance {ρ : Type} : Monad (Reader ρ) where
  pure x := Reader.mk (fun _ => x)
  bind m f := Reader.mk (fun r => (f (m.run r)).run r)

def Reader.read {ρ : Type} : Reader ρ ρ := Reader.mk (fun r => r)

def Reader.withChanged {ρ α : Type} (change : ρ -> ρ) (m : Reader ρ α) : Reader ρ α :=
  Reader.mk (fun r => m.run (change r))

structure Settings where
  use24h : Bool
  platformWord : String

def clockStyle : Reader Settings String := do
  let s <- Reader.read
  pure (if s.use24h then "24h" else "12h")

def threeStyles : Reader Settings (List String) := do
  let a <- clockStyle
  let b <- Reader.withChanged (fun s => { s with use24h := true }) clockStyle
  let c <- clockStyle
  pure [a, b, c]

#eval threeStyles.run (Settings.mk false "platform")
