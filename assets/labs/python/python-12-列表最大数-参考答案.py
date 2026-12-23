groups = [[2, 9, 4], [15, 3, 11], [7, 21, 18], [100, 99, 101], [5, 5, 4]]
for group in groups:
    maxx = group[0]
    for k in group:
        if maxx < k:
            maxx = k
    print(maxx)
