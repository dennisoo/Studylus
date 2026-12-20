structure PanelSize where
  width : Nat
  height : Nat
  deriving Repr, BEq

def flipPanel (panel : PanelSize) : PanelSize :=
  sorry
