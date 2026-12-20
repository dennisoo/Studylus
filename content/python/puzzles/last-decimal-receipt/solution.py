def round_price_correction(correction):
    amount, dropped = divmod(abs(correction), 10)
    if dropped > amount % 10:
        amount += 1
    return -amount if correction < 0 else amount
