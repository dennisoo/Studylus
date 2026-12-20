def straddlingTrays (values : List Int) : Nat :=
  let rec count : List Int → Nat
    | left :: middle :: right :: tail =>
      let crosses := (left < middle && middle < right) || (right < middle && middle < left)
      (if crosses then 1 else 0) + count tail
    | _ => 0
  count values
