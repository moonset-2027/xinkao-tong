def encrypt(word):
    result = ""
    for ch in word:
        result += chr((ord(ch) - ord("A") + 3) % 26 + ord("A"))
    return result

words = ["HELLO", "PYTHON", "ABC", "XYZ", "NANJING"]
for word in words:
    print(encrypt(word))
