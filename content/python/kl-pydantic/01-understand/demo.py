from pydantic import BaseModel, ValidationError


class Item(BaseModel):
    name: str
    amount: int


pen = Item(name="pen", amount="3")
print(pen.amount + 1)
try:
    Item(name="cup", amount="two")
except ValidationError as error:
    problem = error.errors()[0]
    print(problem["loc"], problem["msg"])
