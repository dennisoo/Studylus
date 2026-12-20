inductive NumList where
  | empty : NumList
  | cons (head : Nat) (tail : NumList) : NumList
  deriving Repr

#eval NumList.cons 1 (NumList.cons 2 NumList.empty)
#eval 1 :: 2 :: 3 :: []
#eval [1, 2, 3] == 1 :: 2 :: 3 :: []
#eval Nat.succ 3
