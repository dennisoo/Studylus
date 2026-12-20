inductive PanelCmd where
  | flipLeft
  | flipRight
  | copyLeft
  deriving Repr, BEq

def signalPanel (commands : List PanelCmd) : Bool × Bool :=
  sorry
