## Type hints that are checked

Python ignores type hints when the program runs. A dataclass with `amount: int` happily stores the text `"two"`, and the program crashes much later, somewhere else.

A Pydantic **model** checks the data at the moment the object is created. You write a class that inherits from `BaseModel` and pass the values by name:

```python
from pydantic import BaseModel


class Item(BaseModel):
    name: str
    amount: int = 1


print(Item(name="pen", amount="3"))
print(Item(name="cup"))
```

Output:

```text
name='pen' amount=3
name='cup' amount=1
```

The text `"3"` became the number `3`. A field with a default value may be missing, all others are required.

## Convert, but do not guess

For each value, Pydantic asks these questions:

```figure
{"type":"flow","alt":"Decision list for one value. If it already has the right type, it is kept. If it can be converted without losing anything, it is converted, for example the text 3 to the number 3. Otherwise a ValidationError is raised, for example for the text two or for 2.5.","caption":"What happens to a value for a field with the type int.","yes":"yes","no":"no","steps":[{"ask":"Already an int?","then":"keep it: 3"},{"ask":"Same value as an int?","then":"convert it: \"3\" or 3.0"}],"otherwise":"ValidationError: \"two\" or 2.5"}
```

It does not work in every direction: a `str` field does **not** accept the number `5`. The [conversion table](https://docs.pydantic.dev/latest/concepts/conversion_table/) in the documentation lists every case.

## One error, all problems

A `ValidationError` does not stop at the first wrong field. `error.errors()` returns a list with one dictionary per problem:

```python
from pydantic import BaseModel, Field, ValidationError


class Item(BaseModel):
    name: str = Field(min_length=1)
    amount: int = Field(ge=1, le=99)


try:
    Item(name="", amount=0)
except ValidationError as error:
    for problem in error.errors():
        print(problem["loc"], problem["msg"])
```

Output:

```text
('name',) String should have at least 1 character
('amount',) Input should be greater than or equal to 1
```

`Field` adds limits to a type: `ge` means *greater than or equal*, `gt` *greater than*, `le` *less than or equal* and `lt` *less than*. `loc` is a tuple, because the problem can be deep inside: `("lines", 0, "amount")` is the amount of the first line.

## Your own rules

`@field_validator` runs your function for one field. It gets the value and **must return** the value that should be stored. If something is wrong, raise a `ValueError`. Pydantic puts it into the `ValidationError`.

`@model_validator(mode="after")` runs when all fields are ready, so it can compare them. It returns `self`:

```python
from pydantic import BaseModel, field_validator, model_validator


class Trip(BaseModel):
    city: str
    first_day: int
    last_day: int

    @field_validator("city")
    @classmethod
    def clean_city(cls, value):
        return value.strip().title()

    @model_validator(mode="after")
    def check_order(self):
        if self.last_day < self.first_day:
            raise ValueError("the trip ends before it starts")
        return self


print(Trip(city=" rome ", first_day=3, last_day=5))
```

Output:

```text
city='Rome' first_day=3 last_day=5
```

## Nested data and JSON

A field can be another model, or a list of models. `model_validate` takes a dictionary, `model_validate_json` takes JSON text. If the text is not valid JSON, you get a `ValidationError` too. `model_dump` goes the other way and returns a dictionary:

```python
from pydantic import BaseModel


class Player(BaseModel):
    name: str
    points: int = 0


class Team(BaseModel):
    title: str
    players: list[Player]


team = Team.model_validate_json('{"title": "Reds", "players": [{"name": "Ada", "points": 7}, {"name": "Ben"}]}')
print(team.players[0].points)
print(team.model_dump())
```

Output:

```text
7
{'title': 'Reds', 'players': [{'name': 'Ada', 'points': 7}, {'name': 'Ben', 'points': 0}]}
```

Use a model where data comes **into** your program: files, forms, answers from a server. Behind that door, the rest of your code can rely on it.
