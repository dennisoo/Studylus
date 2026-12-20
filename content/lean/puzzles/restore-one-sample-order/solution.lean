def sampleSwap (labels : List Nat) (checkpoint value : Nat) : Option Nat := 
  (List.range (labels.length-1)).find? fun i =>
    match labels[i]?, labels[i+1]? with
    | some a,some b =>
      let changed := labels.set i b |>.set (i+1) a
      a != b && changed[checkpoint]? == some value &&
        (changed.zip (changed.drop 1)).all (fun (u,v) => u <= v)
    | _,_ => false
