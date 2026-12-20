def billableHours (minutes : Nat) : Nat :=
  (minutes + 59) / 60

def baseFee (hours : Nat) : Nat :=
  if hours == 0 then 0 else 4 + 3 * (hours - 1)

def parkingFee (minutes : Nat) (hasDiscount : Bool) : Nat :=
  let fee := baseFee (billableHours minutes)
  let capped := if fee > 20 then 20 else fee
  if hasDiscount then capped / 2 else capped

def receipt (minutes : Nat) (hasDiscount : Bool) : String :=
  s!"{billableHours minutes} h: {parkingFee minutes hasDiscount} EUR"
