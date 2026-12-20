inductive RibbonMark where
  | pause
  | step
  | written (text : String)
  deriving Repr, BEq

def markerText : RibbonMark -> String
  | .pause => "wait"
  | .step => "go"
  | .written text => text
