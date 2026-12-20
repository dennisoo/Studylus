import io


def clean_lines(text):
    result = []
    with io.StringIO(text) as stream:
        for line in stream:
            cleaned = line.strip()
            if cleaned:
                result.append(cleaned)
    return result
