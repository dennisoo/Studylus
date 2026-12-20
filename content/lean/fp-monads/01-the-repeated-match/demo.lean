def splitLabel (label : String) : Option (String × String) :=
  match label.splitOn ":" with
  | [zone, weight] => some (zone, weight)
  | _ => none

def zoneRate (zone : String) : Option Nat :=
  match zone with
  | "north" => some 3
  | "south" => some 5
  | _ => none

def price (label : String) : Option Nat :=
  splitLabel label >>= fun (zone, weightText) =>
    zoneRate zone >>= fun rate =>
      weightText.toNat? >>= fun kg =>
        some (rate * kg)

#eval price "north:12"
#eval price "south:2"
#eval price "north"
#eval price "moon:3"
#eval price "south:heavy"
