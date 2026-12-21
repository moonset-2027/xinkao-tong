def moves(n):
    if n == 1:
        return 1
    return 2 * moves(n - 1) + 1

for n in range(1, 6):
    print(f"{n}层：{moves(n)}次")
