import io


def count_non_empty_lines(text):
    count = 0
    with io.StringIO(text) as stream:
        for line in stream:
            if line.strip():
                count += 1
    return count
