`quietVowels(line)` gets a string of English letters and carets (^) and returns the remaining letters in order. Never return carets. Between consecutive vowels (or before the first vowel), count the carets, ignoring any consonants between them. Drop a vowel if that count is odd. Start a fresh count after every vowel, even if dropped. Vowels are a, e, i, o, u in either case. Keep each letter's original case.

The code below gives wrong results for some inputs. Find the bug and fix it.
