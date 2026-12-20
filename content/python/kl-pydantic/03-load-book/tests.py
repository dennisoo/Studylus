from pydantic import ValidationError


def wrong_fields(load, data):
    try:
        load(data)
    except ValidationError as error:
        return sorted(problem["loc"][0] for problem in error.errors())
    return []


def run(mod, case):
    case("load_book({'title': 'Dune', 'pages': '412'}).model_dump()", lambda: mod.load_book({"title": "Dune", "pages": "412"}).model_dump(), {"title": "Dune", "pages": 412, "tags": []})
    case("load_book({'title': 'Emma', 'pages': 474, 'tags': ['classic']}).tags", lambda: mod.load_book({"title": "Emma", "pages": 474, "tags": ["classic"]}).tags, ["classic"])
    case("wrong fields of {'title': 'Dune', 'pages': 'many'}", lambda: wrong_fields(mod.load_book, {"title": "Dune", "pages": "many"}), ["pages"])
    case("wrong fields of {'title': 'Dune', 'pages': 1.5}", lambda: wrong_fields(mod.load_book, {"title": "Dune", "pages": 1.5}), ["pages"])
    case("wrong fields of {}", lambda: wrong_fields(mod.load_book, {}), ["pages", "title"])
    case("wrong fields of {'title': 'Dune', 'pages': 412, 'tags': [7]}", lambda: wrong_fields(mod.load_book, {"title": "Dune", "pages": 412, "tags": [7]}), ["tags"])
