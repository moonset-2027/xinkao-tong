data = [12, 5, 12, 7, 5, 9, 1]
unique = []
for x in data:
    if x not in unique:
        unique.append(x)
ordered = sorted(unique)
print("去重后：" + " ".join(map(str, unique)))
print("升序：" + " ".join(map(str, ordered)))
print(f"元素个数：{len(ordered)}")
print(f"最大值：{max(ordered)}")
print(f"最小值：{min(ordered)}")
