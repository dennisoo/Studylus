def isOverdue (deadline : Nat) (today : Nat) : Bool :=
  deadline - today < 0
