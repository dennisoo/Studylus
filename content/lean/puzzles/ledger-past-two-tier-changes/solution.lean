def firstLedger (target limit : Nat) : Option Nat :=
  (List.range (limit + 1)).find? fun size =>
    let credit := if size < 4 then size else if size < 6 then size + 2
      else if size < 8 then size + 4 else size + 4 + 3 * ((size - 8) / 3 + 1) - 6
    credit ≥ target
