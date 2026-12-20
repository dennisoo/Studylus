`ticketLog capacity events` gets a room size and a list of group arrivals or departures. Return one ticket number per event.

- The room starts empty. A numbered event is a group size. Admit the entire group if it fits, including a group of zero. Otherwise nobody enters.
- Each admitted group receives the next number, starting at 1. Output that number. Output 0 for rejected groups.
- A missing event removes the oldest admitted group still inside, if any, and outputs 0. Every arrival is separate, even for equal sizes. An empty list gives an empty list.
