# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。
scores = [88, 76, 92, 58, 95, 81, 67, 90]

total = ①
print(f"总分：{total}")

avg = ②
print(f"平均分：{avg:.1f}")

excellent = sum(1 for s in scores if ③)
print(f"优秀人数：{excellent}")

print(f"最高分：{④}")
print(f"最低分：{⑤}")
