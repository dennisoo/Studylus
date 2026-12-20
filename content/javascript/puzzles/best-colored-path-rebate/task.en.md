`claimFare(size, routes)` takes a station count and one-way routes. Return the lowest fare from station 0 to station size minus one, or -1 if unreachable.

- Each route is [from, to, color, fare]. Pay for each route taken. Duplicate routes are allowed.
- You may claim any three consecutive tickets whose outer colors match and whose middle color differs. The cheaper outer ticket becomes free. A ticket may belong to at most one claim, even as the middle ticket.
- There are 1 to 30 stations and 0 to 80 routes. Station indices are valid; each route goes to a larger index. Colors are integers 0 to 2; fares are integers 0 to 9. Staying at the destination costs zero.
