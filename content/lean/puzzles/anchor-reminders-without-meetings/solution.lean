def reminderSlots (offered : List Nat) (windows : List (Nat × Nat × Nat)) (gap : Nat) : Option (List Nat) := 
  let times := offered.eraseDups.mergeSort (· <= ·)
  let rec explore (todo : List Nat) (last : Option Nat) : List (List Nat) :=
    match todo with
    | [] => [[]]
    | t :: rest =>
      let skip := explore rest last
      if last.all (fun before => t-before >= gap) then
        (explore rest (some t)).map (t :: ·) ++ skip
      else skip
  let valid := (explore times none).filter fun chosen =>
    windows.all fun (a,b,demand) =>
      chosen.countP (fun n => a <= n && n <= b) >= demand
  valid.foldl (fun (best : Option (List Nat)) choice =>
    if best.all (fun b => choice.length < b.length) then some choice else best) none
