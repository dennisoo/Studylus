import json


def active_names(json_text: str) -> list[str]:
    items = json.loads(json_text)
    return sorted(item["name"] for item in items if item["active"])
