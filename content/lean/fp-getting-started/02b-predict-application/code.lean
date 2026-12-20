def double (n : Nat) : Nat := n * 2
def inc (n : Nat) : Nat := n + 1

#eval double 3 + 1
#eval double (3 + 1)
#eval inc (double 3)
#eval double (inc 3) * inc 1
