def fair(cards):
    for card in cards:
        left, mark, right = card
        if left < mark < right or right < mark < left:
            return card
    return ''
