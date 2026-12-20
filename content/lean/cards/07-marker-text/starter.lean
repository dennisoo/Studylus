inductive RibbonMark where
  | pause
  | step
  | written (text : String)
  deriving Repr, BEq

def markerText (mark : RibbonMark) : String :=
  sorry
