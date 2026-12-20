structure Reader (ρ α : Type) where
  run : ρ -> α

instance {ρ : Type} : Monad (Reader ρ) where
  pure x := Reader.mk (fun _ => x)
  bind m f := Reader.mk (fun r => (f (m.run r)).run r)

def Reader.read {ρ : Type} : Reader ρ ρ := Reader.mk (fun r => r)

structure Shop where
  currency : String
  discount : Nat
  roundUp : Bool

def discounted (price : Nat) : Reader Shop Nat :=
  sorry

def label (price : Nat) : Reader Shop String :=
  sorry

def receiptLine (name : String) (price : Nat) : Reader Shop String :=
  sorry

def total (prices : List Nat) : Reader Shop Nat :=
  sorry

def withDiscount {α : Type} (percent : Nat) (part : Reader Shop α) : Reader Shop α :=
  sorry

def twoPrices (price sale : Nat) : Reader Shop (Nat × Nat × Nat) :=
  sorry
