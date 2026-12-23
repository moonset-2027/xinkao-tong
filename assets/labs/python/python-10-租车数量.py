# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。
trips = [(45, 60), (60, 60), (100, 53), (60, 61), (120, 41)]
for n, m in trips:
    capacity = ①
    if ②:
        buses = n // capacity
    else:
        buses = ③
    print("需要租车", buses, "辆")
