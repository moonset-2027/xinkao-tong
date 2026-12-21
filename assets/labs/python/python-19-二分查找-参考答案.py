def search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
targets = [23, 72, 2, 50, 91]
for t in targets:
    p = search(arr, t)
    print(f"{t}：下标 {p}" if p != -1 else f"{t}：未找到")
