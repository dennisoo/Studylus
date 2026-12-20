def missing_box_indices(codes):
    return [i for i in range(1, len(codes) - 1) if not codes[i]
            and codes[i - 1] and codes[i + 1]
            and (len(codes[i - 1]) < len(codes[i + 1])
                 or codes[i - 1] == codes[i + 1])]
