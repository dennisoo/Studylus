Given a track, a starting position and a repeated list of moves, `palletStop(limit, start, moves, rounds)` returns the pallet's final position.

- Positions run from 0 to limit. For each move add its signed distance, stopping at the end of the track if necessary. Discard any distance beyond that end.
- Apply the whole list in order, exactly rounds times. Empty moves or zero rounds leave the start unchanged.
- All values are integers. The start is valid. Limit and rounds are each 0–1,000,000,000. There are at most 200 moves, each from −1000 to 1000.
