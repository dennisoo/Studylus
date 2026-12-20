def rim(tags):
    if len(tags) < 2:
        return 0
    for width in range(1, len(tags[0]) + 1):
        views = {(tag[:width], tag[-width:]) for tag in tags}
        if len(views) == len(tags):
            return width
    return -1
