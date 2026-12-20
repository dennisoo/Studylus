def optionalOffset (reading : Option Int) (delta : Int) : Option Int :=
  match reading with
  | none => none
  | some value => some (value + delta)
