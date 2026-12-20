def floorTicket (board : List (List Nat)) (r c : Nat) (downFirst : Bool) : Sum Nat Nat := 
  let point := fun a b => board[a]?.bind (fun row => row[b]?)
  match point r c with
  | none => .inl 0
  | some a =>
    let next := if downFirst then point (r+1) c else point r (c+1)
    match next with
    | none => .inl 1
    | some b =>
      match point (r+1) (c+1) with
      | none => .inl 2
      | some v => .inr (a+b+v)
