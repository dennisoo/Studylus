`returnOffer(offers)` takes a list of offers. Return the first zero-based index of an offer with exactly one matching return offer anywhere else in the list.

- An offer is a two-letter string: the first letter is given and the second is wanted. A return offer gives the wanted letter and wants the given letter.
- Trading a letter for itself is not allowed. Count duplicate entries separately, including returns that appear before the offer.
- There are 0 to 200 offers, all using lowercase English letters. Return -1 if none qualifies.
