def active_rates(ranges, times):
    from heapq import heappop, heappush

    intervals = [(ranges[i], i, ranges[i + 1], ranges[i + 2])
                 for i in range(0, len(ranges), 3)]
    intervals.sort()
    result = [0] * len(times)
    heap = []
    i = 0
    for time, index in sorted((time, j) for j, time in enumerate(times)):
        while i < len(intervals) and intervals[i][0] <= time:
            _, priority, stop, rate = intervals[i]
            heappush(heap, (-priority, stop, rate))
            i += 1
        while heap and heap[0][1] <= time:
            heappop(heap)
        if heap:
            result[index] = heap[0][2]
    return result
