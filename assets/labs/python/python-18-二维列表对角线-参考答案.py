matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
main = [matrix[i][i] for i in range(3)]
anti = [matrix[i][2 - i] for i in range(3)]
print("主对角线：" + " ".join(map(str, main)))
print(f"主对角线和：{sum(main)}")
print("副对角线：" + " ".join(map(str, anti)))
print(f"副对角线和：{sum(anti)}")
print(f"最大值：{max(max(row) for row in matrix)}")
