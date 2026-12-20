def parse_port(text: str) -> int | None:
    try:
        port = int(text)
        if 1 <= port < 65535:
            return port
    except Exception:
        return 0
    return None
