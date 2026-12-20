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

def discounted (price : Nat) : Reader Shop Nat := do
  let shop <- Reader.read
  let cut := price * (100 - shop.discount)
  pure (if shop.roundUp then (cut + 99) / 100 else cut / 100)

def label (price : Nat) : Reader Shop String := do
  let shop <- Reader.read
  let cents := price % 100
  let pad := if cents < 10 then "0" else ""
  pure s!"{price / 100}.{pad}{cents} {shop.currency}"

def receiptLine (name : String) (price : Nat) : Reader Shop String := do
  let shown <- label (<- discounted price)
  pure s!"{name}: {shown}"

def total : List Nat -> Reader Shop Nat
  | [] => pure 0
  | p :: rest => do
    let first <- discounted p
    let others <- total rest
    pure (first + others)

def withDiscount {α : Type} (percent : Nat) (part : Reader Shop α) : Reader Shop α :=
  Reader.mk (fun shop => part.run { shop with discount := percent })

def twoPrices (price sale : Nat) : Reader Shop (Nat × Nat × Nat) := do
  let normal <- discounted price
  let cheap <- withDiscount sale (discounted price)
  let again <- discounted price
  pure (normal, cheap, again)
