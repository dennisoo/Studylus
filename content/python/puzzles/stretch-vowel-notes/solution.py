def stretch(text):
    seen = {}
    out = []
    for char in text:
        if char in "aeiouAEIOU":
            key = char.lower()
            latest, count = seen.get(key, ("", 0))
            count = count + 1 if char == latest else 1
            seen[key] = (char, count)
            out.append(char * count)
        else:
            out.append(char)
    return "".join(out)
