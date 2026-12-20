def zoneRewind (zones cells : Nat) (events : List (Nat × Nat × Nat × Nat)) : List (List Nat) := 
  let initial := List.replicate zones (List.replicate cells 0)
  let (panel,_) := events.foldl (fun (panel,pins) (code,zone,arg,value) =>
    match panel[zone]? with
    | none => (panel,pins)
    | some row =>
      if code == 0 then (panel.set zone (row.set arg value),pins)
      else if code == 1 then (panel,(zone,arg,row)::pins)
      else if code == 2 then
        match pins.find? (fun (z,name,_) => z == zone && name == arg) with
        | some (_,_,saved) =>
          (panel.set zone saved,pins.filter (fun (z,name,_) => z != zone || name != arg))
        | none => (panel,pins)
      else (panel,pins)) (initial, ([] : List (Nat × Nat × List Nat)))
  panel
