"""Simple text statistics helpers."""
import re


def word_count(text):
    """Number of whitespace-separated words."""
    return len(text.strip().split(" "))


def unique_word_count(text):
    """Number of distinct words, case-insensitive."""
    return len(set(text.split()))


def sentence_count(text):
    """Number of sentences ending in '.', '!' or '?'."""
    return len(re.findall(r"[.!?]", text))
