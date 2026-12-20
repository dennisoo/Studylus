def blank_gaps_between_cues(script):
    cues = [(i, line[0].isupper()) for i, line in enumerate(script.split('/')) if line]
    return [
        j - i - 1
        for (i, left), (j, right) in zip(cues, cues[1:])
        if left != right
    ]
