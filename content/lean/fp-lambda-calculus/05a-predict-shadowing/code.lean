#eval (fun x => (fun x => x + 1) (x * 2)) 5
#eval (fun x => fun y => x - y) 10 3
#eval (fun x => (fun x => fun y => x + y) 1 x) 5
#eval let x := 1; let f := fun y => x + y; let x := 100; f x
