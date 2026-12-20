def first_accepted_pair(first_requests, second_requests):
    for i, (left, right) in enumerate(zip(first_requests, second_requests)):
        if left != right:
            return left + right
        for fallback in second_requests[i + 1:i + 3]:
            if fallback != left and fallback.isupper() == right.isupper():
                return left + fallback
    return ''
