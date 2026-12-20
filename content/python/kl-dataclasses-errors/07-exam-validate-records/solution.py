def validate_scores(lines: list[str]) -> list[tuple[str, int]]:
    valid: list[tuple[str, int]] = []
    for line in lines:
        try:
            raw_name, raw_score = line.split(":")
            score = int(raw_score)
        except ValueError:
            continue
        name = raw_name.strip()
        if name and 0 <= score <= 100:
            valid.append((name, score))
    return valid
