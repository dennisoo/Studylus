inductive RibbonEdit where
  | keep (count : Nat)
  | discard (count : Nat)
  | insert (label : String)
  deriving Repr, BEq

def editRibbon (ribbon : List String) (edits : List RibbonEdit) : Option (List String) :=
  sorry
