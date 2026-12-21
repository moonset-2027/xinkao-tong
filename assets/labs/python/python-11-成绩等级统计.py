# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。
scores = [95, 82, 76, 58, 91, 64, 88, 73, 49, 100]
levels = {"优秀": 0, "良好": 0, "合格": 0, "待提高": 0}
for s in scores:
    if ①:
        levels["优秀"] += 1
    elif ②:
        levels["良好"] += 1
    elif ③:
        levels["合格"] += 1
    else:
        levels["待提高"] += 1
for k in ["优秀", "良好", "合格", "待提高"]:
    print(f"{k}：{levels[k]}")
print(f"平均分：{④⑤}")
