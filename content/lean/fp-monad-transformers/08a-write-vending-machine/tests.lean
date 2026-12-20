deriving instance BEq for Except

def box (credit : Nat) : Vending := Vending.mk credit [("gum", 5), ("tea", 2), ("soup", 0)]

def customer : Machine Nat := do
  insertCoin 50
  insertCoin 50
  let _ <- buyAll ["tea", "gum"]
  refund

#eval Studylus.check "(insertCoin 50).run (box 20)" ((insertCoin 50).run (box 20)) (.ok ((), box 70))
#eval Studylus.check "(insertCoin 30).run (box 20)" ((insertCoin 30).run (box 20)) (.error "no such coin: 30")
#eval Studylus.check "(insertCoin 0).run (box 20)" ((insertCoin 0).run (box 20)) (.error "no such coin: 0")
#eval Studylus.check "(takeOne \"tea\").run (box 0)" ((takeOne "tea").run (box 0)) (.ok ((), Vending.mk 0 [("gum", 5), ("tea", 1), ("soup", 0)]))
#eval Studylus.check "(takeOne \"soup\").run (box 0)" ((takeOne "soup").run (box 0)) (.error "sold out: soup")
#eval Studylus.check "(takeOne \"cake\").run (box 0)" ((takeOne "cake").run (box 0)) (.error "sold out: cake")
#eval Studylus.check "(buy \"tea\").run (box 70)" ((buy "tea").run (box 70)) (.ok (50, Vending.mk 20 [("gum", 5), ("tea", 1), ("soup", 0)]))
#eval Studylus.check "(buy \"tea\").run (box 50)" ((buy "tea").run (box 50)) (.ok (50, Vending.mk 0 [("gum", 5), ("tea", 1), ("soup", 0)]))
#eval Studylus.check "(buy \"tea\").run (box 20)" ((buy "tea").run (box 20)) (.error "30 missing")
#eval Studylus.check "(buy \"cake\").run (box 0)" ((buy "cake").run (box 0)) (.error "unknown: cake")
#eval Studylus.check "(buy \"soup\").run (box 30)" ((buy "soup").run (box 30)) (.error "50 missing")
#eval Studylus.check "(buy \"soup\").run (box 90)" ((buy "soup").run (box 90)) (.error "sold out: soup")
#eval Studylus.check "(buyAll [\"gum\", \"tea\", \"gum\"]).run (box 100)" ((buyAll ["gum", "tea", "gum"]).run (box 100)) (.ok (90, Vending.mk 10 [("gum", 3), ("tea", 1), ("soup", 0)]))
#eval Studylus.check "(buyAll [\"gum\", \"tea\", \"tea\"]).run (box 100)" ((buyAll ["gum", "tea", "tea"]).run (box 100)) (.error "20 missing")
#eval Studylus.check "(buyAll []).run (box 5)" ((buyAll []).run (box 5)) (.ok (0, box 5))
#eval Studylus.check "refund.run (box 40)" (refund.run (box 40)) (.ok (40, box 0))
#eval Studylus.check "customer.run (box 0)" (customer.run (box 0)) (.ok (30, Vending.mk 0 [("gum", 4), ("tea", 1), ("soup", 0)]))
