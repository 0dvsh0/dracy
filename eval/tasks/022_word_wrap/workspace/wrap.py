import textwrap


def word_wrap(text, width):
    if width < 1:
        raise ValueError("width must be >= 1")
    return "\n".join(textwrap.wrap(text, width=width))
