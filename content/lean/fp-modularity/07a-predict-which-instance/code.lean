class Label (α : Type) where
  label : α -> String

instance : Label Nat where
  label n := "n" ++ toString n

instance : Label Bool where
  label b := if b then "yes" else "no"

instance {α : Type} [Label α] : Label (List α) where
  label xs := "[" ++ String.intercalate "," (xs.map Label.label) ++ "]"

instance {α β : Type} [Label α] [Label β] : Label (α × β) where
  label p := Label.label p.1 ++ "/" ++ Label.label p.2

structure Loud (α : Type) where
  val : α

instance {α : Type} [Label α] : Label (Loud α) where
  label x := (Label.label x.val).toUpper

instance : Label Nat where
  label n := "#" ++ toString n

#eval Label.label (3 : Nat)
#eval Label.label [true, false]
#eval Label.label ([1, 2], true)
#eval Label.label (Loud.mk [true])
#eval Label.label (Loud.mk (7 : Nat))
