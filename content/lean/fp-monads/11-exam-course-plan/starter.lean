structure Course where
  name : String
  credits : Nat
  requires : List String
  deriving Repr, BEq

def findCourse (cat : List Course) (name : String) : Except String Course :=
  sorry

def noDuplicates (plan : List String) : Except String Unit :=
  sorry

def checkOrder (cat : List Course) (plan : List String) : Except String Unit :=
  sorry

def totalCredits (cat : List Course) (plan : List String) (limit : Nat) : Except String Nat :=
  sorry

def validatePlan (cat : List Course) (plan : List String) (limit : Nat) : Except String Nat :=
  sorry
