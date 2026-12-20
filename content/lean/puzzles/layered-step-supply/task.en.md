`orderTags red blue budget` gets the available red and blue item counts and the maximum items per order. Return the total number of tags needed for one copy of every possible order.

An order is a pair of counts, one per color, within stock and with sum at most `budget`. Each order needs one address tag and one extra tag per red item. Include the empty order. Each input can be as large as one billion.
