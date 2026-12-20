def restoreSeats (seats : List (Option Nat)) (cutoff : Nat) : List (Option Nat) :=
  let (_, output) := seats.zipIdx.foldl (fun (last, row) (seat, i) =>
    if i < cutoff then (none, seat :: row)
    else
      let filled := seat.or last
      (filled, filled :: row)) ((none, []) : Option Nat × List (Option Nat))
  output.reverse
