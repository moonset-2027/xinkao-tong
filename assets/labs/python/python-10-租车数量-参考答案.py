trips = [(45, 60), (60, 60), (100, 53), (60, 61), (120, 41)]
for n, m in trips:
    capacity = m - 1
    if n % capacity == 0:
        buses = n // capacity
    else:
        buses = n // capacity + 1
    print("需要租车", buses, "辆")
