def round_price_correction(correction):
    amount, dropped = divmod(abs(correction), 10)
    signed = -amount if correction < 0 else amount
    if dropped > amount % 10:
        signed += 1
    return signed
