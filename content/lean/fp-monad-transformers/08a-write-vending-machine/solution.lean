structure Vending where
  credit : Nat
  stock : List (String × Nat)
  deriving Repr, BEq

abbrev Machine := StateT Vending (Except String)

def priceOf (name : String) : Except String Nat :=
  match name with
  | "tea" => pure 50
  | "soup" => pure 80
  | "gum" => pure 20
  | _ => throw s!"unknown: {name}"

def insertCoin (coin : Nat) : Machine Unit := do
  if !([10, 20, 50, 100].contains coin) then throw s!"no such coin: {coin}"
  modify (fun v => { v with credit := v.credit + coin })

def takeOne (name : String) : Machine Unit := do
  let v <- get
  let count := (v.stock.lookup name).getD 0
  if count == 0 then throw s!"sold out: {name}"
  set { v with stock := v.stock.map (fun (n, c) => if n == name then (n, c - 1) else (n, c)) }

def buy (name : String) : Machine Nat := do
  let price <- priceOf name
  let credit := (<- get).credit
  if credit < price then throw s!"{price - credit} missing"
  takeOne name
  modify (fun v => { v with credit := v.credit - price })
  return price

def buyAll : List String -> Machine Nat
  | [] => return 0
  | name :: rest => do
    let price <- buy name
    let others <- buyAll rest
    return price + others

def refund : Machine Nat := do
  let v <- get
  set { v with credit := 0 }
  return v.credit
