`scrapLength length rounds take` gets a strip length, a number of cutting rounds, and a scrap count. Return the total length of the first `take` final scraps.

- In each round, replace every scrap by two scraps in its place, left then right. Their whole lengths are equal if possible. Otherwise the left one gets the extra unit.
- Keep zero-length scraps in order and cut them too. With no rounds there is just the original strip.
- If fewer than `take` scraps exist, take them all. There may be 30 rounds.
