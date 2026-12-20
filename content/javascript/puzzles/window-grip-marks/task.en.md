Given a grip's reach and a list of window moves, `regrips(reach, moves)` returns the zero-based move numbers that require a fresh grip.

- Start with the grip at mark zero. Add each signed move to the mark. The marks from −reach to reach are usable, including both ends.
- If the next move would end outside that range, lift the grip back to zero before making the whole move. Record that move number once.
- Reach is an integer from 0 to 100. There are at most 200 integer moves, each between −reach and reach. No fresh grips gives an empty list.
