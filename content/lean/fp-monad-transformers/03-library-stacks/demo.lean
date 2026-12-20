abbrev Shop := ReaderT Nat (StateT Nat (Except String))

def add (price : Nat) : Shop Unit := do
  let limit <- read
  let total <- get
  if total + price > limit then
    throw s!"{total + price} is over the limit {limit}"
  set (total + price)

def order : Shop Nat := do
  add 12
  add 5
  return 2

#eval (order.run 20).run 0
#eval (order.run 15).run 0
