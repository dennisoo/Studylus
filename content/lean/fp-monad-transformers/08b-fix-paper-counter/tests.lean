deriving instance BEq for Except

#eval Studylus.check "runPrinter (printPage \"a\") 3" (runPrinter (printPage "a") 3) ((.ok (), 2))
#eval Studylus.check "runPrinter (printPage \"a\") 0" (runPrinter (printPage "a") 0) ((.error "out of paper", 0))
#eval Studylus.check "runPrinter (printPage \"\") 3" (runPrinter (printPage "") 3) ((.error "jam", 2))
#eval Studylus.check "runPrinter (printAll [\"a\", \"b\"]) 10" (runPrinter (printAll ["a", "b"]) 10) ((.ok 2, 8))
#eval Studylus.check "runPrinter (printAll [\"a\", \"b\", \"\"]) 10" (runPrinter (printAll ["a", "b", ""]) 10) ((.error "jam", 7))
#eval Studylus.check "runPrinter (printAll [\"a\", \"b\", \"c\"]) 2" (runPrinter (printAll ["a", "b", "c"]) 2) ((.error "out of paper", 0))
#eval Studylus.check "runPrinter (printSafely [\"a\", \"\", \"b\"]) 10" (runPrinter (printSafely ["a", "", "b"]) 10) ((.ok 2, 7))
#eval Studylus.check "runPrinter (printSafely [\"\", \"\", \"a\"]) 2" (runPrinter (printSafely ["", "", "a"]) 2) ((.ok 0, 0))
#eval Studylus.check "runPrinter (printSafely []) 4" (runPrinter (printSafely []) 4) ((.ok 0, 4))
