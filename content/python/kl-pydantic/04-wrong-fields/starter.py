from pydantic import BaseModel, Field, ValidationError


class Order(BaseModel):
    item: str
    amount: int


def wrong_fields(data):
    pass
