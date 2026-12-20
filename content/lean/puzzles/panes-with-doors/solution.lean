def markedPanes (board : List (List Char)) : List Nat := 
  board.map fun line =>
    let (_,_,_,good) := line.foldl (fun (opened,marks,cracked,good) tile =>
      if tile == 'D' then (true,0,false,good + if opened && marks == 1 && !cracked then 1 else 0)
      else if !opened then (opened,marks,cracked,good)
      else (true,marks + if tile == '*' then 1 else 0,cracked || tile == '!',good))
      (false,(0 : Nat),false,0)
    good
