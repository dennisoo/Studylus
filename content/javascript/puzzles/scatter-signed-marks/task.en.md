Given a row of cards, `cardFaces(cards)` returns their visible numbers from left to right.

- A card showing a number from 0 to 9 keeps that number. A card marked −d points to the card d positions to its left. It shows 9 minus that card’s visible number.
- A pointer can point to another pointer. Treat each position separately, including repeats. For an empty row, return an empty list.
- There are at most 200 cards. Each entry is either an integer from 0 to 9 or a negative integer pointing to an existing card to its left.

The code below gives wrong results for some inputs. Find the bug and fix it.
