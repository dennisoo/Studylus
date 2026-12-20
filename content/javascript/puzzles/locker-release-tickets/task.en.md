Given badge scans in time order, `lockerTickets(scans)` returns the locker number printed at each entry.

- Each lowercase English letter identifies one visitor. Their first scan is an entry; later scans alternate exit and entry. An exit frees their locker immediately and prints nothing.
- On entry, use that visitor's most recent locker if it is free. Otherwise use the smallest free positive locker number. A first-time visitor also takes the smallest free number.
- All lockers start free. There are always enough. There are at most 1000 scans. No scans gives an empty list.
