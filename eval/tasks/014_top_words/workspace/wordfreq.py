from collections import Counter


def top_words(text, k):
    if k <= 0:
        return []
    words = text.lower().split()
    return Counter(words).most_common(k)
