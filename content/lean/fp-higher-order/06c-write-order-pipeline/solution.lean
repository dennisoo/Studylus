structure Order where
  item : String
  qty : Nat
  cents : Nat
  express : Bool

def Order.total (o : Order) : Nat := o.qty * o.cents

def expressRevenue (os : List Order) : Nat :=
  os.filter (fun o => o.express) |>.map (fun o => o.total) |>.foldl (fun acc t => acc + t) 0

def bigOrderItems (os : List Order) : List String :=
  os.filter (fun o => o.total >= 1000) |>.map (fun o => o.item)

def bigUnits (os : List Order) : Nat :=
  os.filter (fun o => o.total >= 1000) |>.map (fun o => o.qty) |>.foldl (fun acc q => acc + q) 0
