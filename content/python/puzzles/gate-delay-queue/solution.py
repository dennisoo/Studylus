def sent_requests(events):
    from collections import deque

    waiting = deque()
    sent = []
    clear = 0
    for event in events:
        if event == '.':
            clear += 1
            if clear == 2:
                if waiting:
                    sent.append(waiting.popleft())
                clear = 0
        else:
            clear = 0
            if event == '!':
                waiting.rotate(-1)
            else:
                waiting.append(event)
    return ''.join(sent)
