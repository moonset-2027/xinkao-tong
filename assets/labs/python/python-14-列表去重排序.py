# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。
data = [12, 5, 12, 7, 5, 9, 1]
unique = []
for x in data:
    if ①:
        ②
ordered = ③
print("去重后：" + " ".join(map(str, unique)))
print("升序：" + " ".join(map(str, ordered)))
print(f"元素个数：{len(ordered)}")
print(f"最大值：{④}")
print(f"最小值：{⑤}")
