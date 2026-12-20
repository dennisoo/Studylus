def pack(total, box, strip):
    boxes, rest = divmod(total, box)
    strips, loose = divmod(rest, strip)
    if boxes and (rest + box) % strip < loose:
        strips, loose = divmod(rest + box, strip)
        boxes -= 1
    return boxes, strips, loose
