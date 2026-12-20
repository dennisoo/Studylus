structure Duration where
  private mk ::
  private secs : Nat

namespace Duration

private def pad (n : Nat) : String :=
  if n < 10 then "0" ++ toString n else toString n

def ofSeconds (n : Nat) : Duration := Duration.mk n

def seconds (d : Duration) : Nat := d.secs

instance : Add Duration where
  add a b := Duration.mk (a.secs + b.secs)

instance : ToString Duration where
  toString d := s!"{d.secs / 60}:{pad (d.secs % 60)}"

end Duration

#eval toString (Duration.ofSeconds 185 + Duration.ofSeconds 241)
