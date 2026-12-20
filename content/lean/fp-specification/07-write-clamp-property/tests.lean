#eval Studylus.check "clampOk clamp 2 8 5" (clampOk clamp 2 8 5) true
#eval Studylus.check "clampOk clamp 2 8 0" (clampOk clamp 2 8 0) true
#eval Studylus.check "clampOk clamp 2 8 20" (clampOk clamp 2 8 20) true
#eval Studylus.check "clampOk clamp 5 5 5" (clampOk clamp 5 5 5) true
#eval Studylus.check "clampOk clamp 0 0 0" (clampOk clamp 0 0 0) true
#eval Studylus.check "clampOk clamp 8 2 5" (clampOk clamp 8 2 5) true
#eval Studylus.check "clampOk (fun lo hi x => max lo (min hi x)) 3 3 9" (clampOk (fun lo hi x => max lo (min hi x)) 3 3 9) true
#eval Studylus.check "clampOk (fun lo hi x => max lo (min hi x)) 9 3 4" (clampOk (fun lo hi x => max lo (min hi x)) 9 3 4) true
#eval Studylus.check "clampOk (fun lo _ _ => lo) 2 8 5" (clampOk (fun lo _ _ => lo) 2 8 5) false
#eval Studylus.check "clampOk (fun lo _ _ => lo) 2 8 0" (clampOk (fun lo _ _ => lo) 2 8 0) true
#eval Studylus.check "clampOk (fun _ hi _ => hi) 2 8 5" (clampOk (fun _ hi _ => hi) 2 8 5) false
#eval Studylus.check "clampOk (fun _ hi _ => hi) 2 8 20" (clampOk (fun _ hi _ => hi) 2 8 20) true
#eval Studylus.check "clampOk (fun _ _ x => x) 2 8 20" (clampOk (fun _ _ x => x) 2 8 20) false
#eval Studylus.check "clampOk (fun _ _ x => x) 2 8 5" (clampOk (fun _ _ x => x) 2 8 5) true
#eval Studylus.check "clampOk (fun lo hi x => if x < lo then lo - 1 else if x > hi then hi else x) 2 8 0" (clampOk (fun lo hi x => if x < lo then lo - 1 else if x > hi then hi else x) 2 8 0) false
#eval Studylus.check "clampOk (fun lo hi x => if x < lo then lo - 1 else if x > hi then hi else x) 2 8 5" (clampOk (fun lo hi x => if x < lo then lo - 1 else if x > hi then hi else x) 2 8 5) true
#eval Studylus.check "clampOk (fun lo hi x => if x >= hi then hi - 1 else if x < lo then lo else x) 2 8 8" (clampOk (fun lo hi x => if x >= hi then hi - 1 else if x < lo then lo else x) 2 8 8) false
#eval Studylus.check "clampOk (fun lo hi x => if x >= hi then hi - 1 else if x < lo then lo else x) 2 8 9" (clampOk (fun lo hi x => if x >= hi then hi - 1 else if x < lo then lo else x) 2 8 9) true
#eval Studylus.check "clampOk (fun _ _ _ => 0) 2 8 5" (clampOk (fun _ _ _ => 0) 2 8 5) false
#eval Studylus.check "clampOk (fun _ _ _ => 0) 0 8 5" (clampOk (fun _ _ _ => 0) 0 8 5) false
#eval Studylus.check "clampOk (fun _ _ _ => 0) 8 2 5" (clampOk (fun _ _ _ => 0) 8 2 5) true
#eval Studylus.check "clampOk (fun lo hi x => if x <= lo then hi else clamp lo hi x) 2 8 2" (clampOk (fun lo hi x => if x <= lo then hi else clamp lo hi x) 2 8 2) false
#eval Studylus.check "clampOk (fun _ _ _ => 9) 5 5 5" (clampOk (fun _ _ _ => 9) 5 5 5) false
