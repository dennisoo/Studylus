def seatRepeats (seats : List Bool) (start : Nat) (period : List Nat) (rounds : Nat) : List Bool × Nat × Bool := 
  let n := seats.length
  let step := fun (state : List Bool × Nat × Bool) =>
    period.foldl (fun (line,p,right) distance =>
      let k := distance%n
      let q := (p+(if right then k else n-k))%n
      if line[q]?.getD false then (line,p,!right)
      else ((line.set p false).set q true,q,right)) state
  let initial := (seats,start,true)
  let rec advance (fuel remaining index : Nat) (state : List Bool × Nat × Bool)
      (visited : List ((List Bool × Nat × Bool) × Nat)) :=
    match fuel with
    | 0 => state
    | more+1 =>
      if remaining == 0 then state else
        if let some (_,prior) := visited.find? (fun p => p.1 == state) then
          let span := index-prior
          (List.range (remaining%span)).foldl (fun now _ => step now) state
        else advance more (remaining-1) (index+1) (step state) ((state,index)::visited)
  advance (2*n*2^n+1) rounds 0 initial []
