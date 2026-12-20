Complete the model `Book`:

- `title` is a text
- `pages` is a whole number
- `tags` is a list of texts. If it is missing, it is an empty list

`load_book(data)` gets a dictionary and returns a `Book`. Wrong data must raise Pydantic's `ValidationError`. Do not catch it.
