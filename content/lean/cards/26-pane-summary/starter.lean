structure Pane where
  title : String
  activeTab : Option String
  deriving Repr, BEq

class HasCaption (α : Type) where
  caption : α -> String

instance : HasCaption Pane :=
  sorry
