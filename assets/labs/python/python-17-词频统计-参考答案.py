text = "to be or not to be"
words = text.split()
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1
for w in sorted(freq, key=lambda x: (-freq[x], words.index(x))):
    print(f"{w}：{freq[w]}")
print(f"不同单词数：{len(freq)}")
