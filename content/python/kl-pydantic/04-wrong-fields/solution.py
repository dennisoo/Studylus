from pydantic import BaseModel, Field, ValidationError


class Order(BaseModel):
    item: str = Field(min_length=1)
    amount: int = Field(ge=1, le=10)


def wrong_fields(data):
    try:
        Order.model_validate(data)
    except ValidationError as error:
        return [problem["loc"][0] for problem in error.errors()]
    return []
