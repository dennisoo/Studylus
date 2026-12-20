inductive PanelCmd where
  | flipLeft
  | flipRight
  | copyLeft
  deriving Repr, BEq

def signalPanel (commands : List PanelCmd) : Bool × Bool :=
  commands.foldl (fun (lamps : Bool × Bool) command =>
    match command with
    | .flipLeft => (not lamps.1, lamps.2)
    | .flipRight => (lamps.1, not lamps.2)
    | .copyLeft => (lamps.1, lamps.1)) (false, false)
