# 参考答案 · Python 操作题（一）· 成绩统计
scores = [88, 76, 92, 58, 95, 81, 67, 90]

total = sum(scores)
print(f"总分：{total}")

avg = total / len(scores)
print(f"平均分：{avg:.1f}")

excellent = sum(1 for s in scores if s >= 90)
print(f"优秀人数：{excellent}")

print(f"最高分：{max(scores)}")
print(f"最低分：{min(scores)}")
