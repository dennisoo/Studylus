def stripeReceipts (lower upper stripe : Nat) : Nat :=
  let rec balance (fuel n : Nat) : Int :=
    match fuel with
    | 0 => 0
    | fuel + 1 => if n == 0 then 0 else Int.ofNat (n % 10) - balance fuel (n / 10)
  (List.range' lower (upper + 1 - lower)).countP
    (fun n => balance 5 n % 5 == Int.ofNat stripe)
