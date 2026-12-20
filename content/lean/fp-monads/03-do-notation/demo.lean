def zoneRate (zone : String) : Option Nat :=
  match zone with
  | "north" => some 3
  | "south" => some 5
  | _ => none

def price (label : String) : Except String Nat := do
  let [zone, weightText] := label.splitOn ":" | throw "label needs exactly one colon"
  let some rate := zoneRate zone | throw s!"unknown zone {zone}"
  let some kg := weightText.toNat? | throw s!"not a weight: {weightText}"
  if kg > 30 then throw "too heavy"
  return rate * kg

#eval price "north:12"
#eval price "north"
#eval price "moon:3"
#eval price "south:heavy"
#eval price "south:31"
