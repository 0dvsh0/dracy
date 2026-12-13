import pytest
from slugify import slugify


@pytest.mark.parametrize("text,expected", [
    ("Hello, World!", "hello-world"),
    ("  A  B__C ", "a-b-c"),
    ("Don't Stop!", "don-t-stop"),
    ("--already--dashed--", "already-dashed"),
    ("Numbers 123 OK", "numbers-123-ok"),
    ("", ""),
    ("   ", ""),
    ("!!!", ""),
    ("Cafe au lait", "cafe-au-lait"),
])
def test_slugify(text, expected):
    assert slugify(text) == expected
