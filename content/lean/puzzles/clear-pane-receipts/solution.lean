def paneReceipts (panes : List (List (Option Nat))) (caps : List (List (Option Nat))) : List (Nat × Nat) := 
  panes.zipIdx.flatMap fun (row, r) =>
    row.zipIdx.filterMap fun (mark, c) =>
      let cap := (caps[r]?).bind (fun line => (line[c]?).join)
      if mark.isSome && cap.isNone then some (r, c) else none
