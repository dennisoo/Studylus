from pydantic import BaseModel


class Book(BaseModel):
    title: str
    pages: int
    tags: list[str] = []


def load_book(data):
    return Book.model_validate(data)
