def fill(mask, links):
    pairs = set(links.split())
    allowed = [set("abc") if c == "?" else {c} for c in mask]
    for i in range(len(mask) - 2, -1, -1):
        allowed[i] = {
            a for a in allowed[i] if any(a + b in pairs for b in allowed[i + 1])
        }
    out = ""
    for choices in allowed:
        good = [c for c in choices if not out or out[-1] + c in pairs]
        if not good:
            return ""
        out += min(good)
    return out
