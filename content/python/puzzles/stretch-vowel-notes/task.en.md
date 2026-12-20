Given a string of at most 250 characters, `stretch(text)` repeats each ASCII vowel as often as it has appeared since its last change of case.

Track a, e, i, o and u separately. For a given vowel, start at one on its first appearance and restart at one when its case differs from its previous appearance. Otherwise add one. Other letters and symbols leave its count alone and are copied once. Use the original text to count. Empty text stays empty.
