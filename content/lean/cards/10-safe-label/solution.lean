def safeLabel (label : String) : Option String :=
  if label.isEmpty then none else some label
