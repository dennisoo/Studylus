def marker_history(requests):
    previous = None
    state = 0
    output = []
    for request in requests:
        if request == 'x':
            state = 0
        else:
            if previous is not None and request != previous:
                state = 1 - state
            previous = request
        output.append(str(state))
    return ''.join(output)
