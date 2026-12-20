abbrev Accounts := List (String × Nat)

abbrev Bank := ReaderT Nat (StateT Accounts (ExceptT String (StateM (List String))))

def journal (line : String) : Bank Unit :=
  sorry

def balance (name : String) : Bank Nat :=
  sorry

def setBalance (name : String) (amount : Nat) : Bank Unit :=
  sorry

def transfer (source target : String) (amount : Nat) : Bank Unit :=
  sorry

def transferAll (orders : List (String × String × Nat)) : Bank Nat :=
  sorry

def runBank {α : Type} (fee : Nat) (accounts : Accounts) (job : Bank α) :
    Except String (α × Accounts) × List String :=
  sorry
