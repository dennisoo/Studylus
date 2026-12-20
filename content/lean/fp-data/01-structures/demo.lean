structure Book where
  title : String
  pages : Nat
  available : Bool
  deriving Repr, BEq

def Book.lend (b : Book) : Book :=
  { b with available := false }

def dune : Book := { title := "Dune", pages := 612, available := true }

#eval dune
#eval dune.lend
#eval dune.lend.available
