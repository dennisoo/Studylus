#eval Studylus.check "handshakesSlow 0" (handshakesSlow 0) 0
#eval Studylus.check "handshakesSlow 1" (handshakesSlow 1) 0
#eval Studylus.check "handshakesSlow 2" (handshakesSlow 2) 1
#eval Studylus.check "handshakesSlow 5" (handshakesSlow 5) 10
#eval Studylus.check "handshakesSlow 10" (handshakesSlow 10) 45
#eval Studylus.check "agrees (fun n => n * (n - 1) / 2) 0" (agrees (fun n => n * (n - 1) / 2) 0) true
#eval Studylus.check "agrees (fun n => n * (n - 1) / 2) 6" (agrees (fun n => n * (n - 1) / 2) 6) true
#eval Studylus.check "agrees (fun n => n * n / 2) 4" (agrees (fun n => n * n / 2) 4) false
#eval Studylus.check "agrees (fun n => n * n / 2) 0" (agrees (fun n => n * n / 2) 0) true
#eval Studylus.check "agrees (fun n => n * (n + 1) / 2) 3" (agrees (fun n => n * (n + 1) / 2) 3) false
#eval Studylus.check "agrees (fun n => if n == 7 then 0 else n * (n - 1) / 2) 20" (agrees (fun n => if n == 7 then 0 else n * (n - 1) / 2) 20) true
#eval Studylus.check "agrees (fun n => if n == 7 then 0 else n * (n - 1) / 2) 7" (agrees (fun n => if n == 7 then 0 else n * (n - 1) / 2) 7) false
#eval Studylus.check "agreesUpTo (fun n => n * (n - 1) / 2) 0" (agreesUpTo (fun n => n * (n - 1) / 2) 0) true
#eval Studylus.check "agreesUpTo (fun n => n * (n - 1) / 2) 20" (agreesUpTo (fun n => n * (n - 1) / 2) 20) true
#eval Studylus.check "agreesUpTo (fun n => if n == 7 then 0 else n * (n - 1) / 2) 6" (agreesUpTo (fun n => if n == 7 then 0 else n * (n - 1) / 2) 6) true
#eval Studylus.check "agreesUpTo (fun n => if n == 7 then 0 else n * (n - 1) / 2) 7" (agreesUpTo (fun n => if n == 7 then 0 else n * (n - 1) / 2) 7) false
#eval Studylus.check "agreesUpTo (fun n => if n == 7 then 0 else n * (n - 1) / 2) 20" (agreesUpTo (fun n => if n == 7 then 0 else n * (n - 1) / 2) 20) false
#eval Studylus.check "agreesUpTo (fun n => n * (n - 1) / 2 + (if n == 0 then 1 else 0)) 0" (agreesUpTo (fun n => n * (n - 1) / 2 + (if n == 0 then 1 else 0)) 0) false
#eval Studylus.check "agreesUpTo (fun n => n * (n - 1) / 2 + (if n == 0 then 1 else 0)) 5" (agreesUpTo (fun n => n * (n - 1) / 2 + (if n == 0 then 1 else 0)) 5) false
#eval Studylus.check "agreesUpTo (fun n => n * (n + 1) / 2) 1" (agreesUpTo (fun n => n * (n + 1) / 2) 1) false
