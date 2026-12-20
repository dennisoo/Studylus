def foldMaps (base overlay : List (List (Option Nat))) : List (List (Option Nat)) := 
  let maxWidth := fun (panel : List (List (Option Nat))) =>
    panel.foldl (fun n line => max n line.length) 0
  let reflectedWidth := maxWidth overlay
  (List.range (max base.length overlay.length)).map fun r =>
    (List.range (max (maxWidth base) reflectedWidth)).map fun c =>
      let here := ((base[r]?).bind (fun line => line[c]?)).join
      let shown := if c >= reflectedWidth then none else
        ((overlay[r]?).bind (fun line => line[reflectedWidth-1-c]?)).join
      here.orElse (fun _ => shown)
