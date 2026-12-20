inductive RibbonEdit where
  | keep (count : Nat)
  | discard (count : Nat)
  | insert (label : String)
  deriving Repr, BEq

def editRibbon (ribbon : List String) : List RibbonEdit -> Option (List String)
  | [] => some ribbon
  | .insert label :: rest =>
    (editRibbon ribbon rest).map (fun tail => label :: tail)
  | .discard n :: rest =>
    if n <= ribbon.length then editRibbon (ribbon.drop n) rest else none
  | .keep n :: rest =>
    if n <= ribbon.length then
      (editRibbon (ribbon.drop n) rest).map (fun tail => ribbon.take n ++ tail)
    else none
