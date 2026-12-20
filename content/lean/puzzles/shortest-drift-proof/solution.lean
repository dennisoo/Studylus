def driftProof (start target : Int) (bands : List (Int × Int)) : Option Nat :=
  let rec search (i : Nat) (states : List (Int × Int × Nat × Bool)) :
      List (Int × Int) -> Option Nat
    | [] => if !states.isEmpty && states.all (fun s => s.2.2.2) then some i else none
    | (lo, hi) :: rest =>
      if !states.isEmpty && states.all (fun s => s.2.2.2) then some i
      else
        let next := states.flatMap fun (pos, last, streak, seen) =>
          ([-1, 1] : List Int).filterMap fun d =>
            let x := pos + d
            let k := if d == last then streak + 1 else 1
            if k <= 2 && lo <= x && x <= hi then some (x, d, k, seen || x == target)
            else none
        search (i + 1) next.eraseDups rest
  search 0 [(start, 0, 0, start == target)] bands
