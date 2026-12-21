text = "Hello, NJ 2026!"
letters = digits = spaces = others = 0
for ch in text:
    if ("a" <= ch <= "z") or ("A" <= ch <= "Z"):
        letters += 1
    elif "0" <= ch <= "9":
        digits += 1
    elif ch == " ":
        spaces += 1
    else:
        others += 1
print(f"字母个数：{letters}")
print(f"数字个数：{digits}")
print(f"空格个数：{spaces}")
print(f"其他字符个数：{others}")
print(f"总字符数：{len(text)}")
