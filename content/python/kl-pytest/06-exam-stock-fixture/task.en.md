`sell(stock, item)` is finished and correct. It takes one piece of `item` out of the dictionary `stock`. When the last piece is sold, the item disappears from the dictionary. An unknown item raises a `KeyError`.

1. Write a fixture `stock` that returns `{"pen": 3, "book": 1}`.
2. `test_sell_one(stock)`: sell a pen and check the whole dictionary.
3. `test_sell_last(stock)`: sell the only book and check the whole dictionary.
4. `test_sell_unknown(stock)`: selling something that is not in stock must raise a `KeyError`.

Your tests must pass with the correct function and fail with broken versions.
