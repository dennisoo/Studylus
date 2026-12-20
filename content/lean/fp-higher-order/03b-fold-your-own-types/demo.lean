inductive Basket where
  | item (cents : Nat)
  | pair (left right : Basket)
  | half (inner : Basket)

def Basket.fold {β : Type} (item : Nat -> β) (pair : β -> β -> β) (half : β -> β) : Basket -> β
  | .item c => item c
  | .pair l r => pair (l.fold item pair half) (r.fold item pair half)
  | .half b => half (b.fold item pair half)

def Basket.total (b : Basket) : Nat :=
  b.fold (fun c => c) (fun l r => l + r) (fun t => t / 2)

def Basket.items (b : Basket) : Nat :=
  b.fold (fun _ => 1) (fun l r => l + r) (fun n => n)

def sample : Basket :=
  .pair (.item 400) (.half (.pair (.item 300) (.item 100)))

#eval sample.total
#eval sample.items
