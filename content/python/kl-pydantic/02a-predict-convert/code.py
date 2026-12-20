from pydantic import BaseModel, ValidationError


class Item(BaseModel):
    name: str
    amount: int


item = Item(name="pen", amount="3")
print(item.amount * 2)
try:
    Item(name=5, amount="x")
except ValidationError as error:
    print(error.error_count())
    print([problem["loc"][0] for problem in error.errors()])
