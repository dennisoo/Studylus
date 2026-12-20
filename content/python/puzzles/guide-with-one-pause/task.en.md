`pause(route, cues)` takes a tour and its timed sightings. Return how many different stop letters could have been the site of one extra beat.

- The tour visits the lowercase ASCII letters in route, one per beat. Exactly one visit lasts two consecutive beats instead. The tour has 0 to 150 visits.
- cues is one character longer than route. At each beat a lowercase letter means that stop was seen; a dot means nothing was recorded.
- Count a letter only once, even if several visits to it fit. Return zero if no visit fits.
