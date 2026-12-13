from slugify import slugify


def test_smoke_basic():
    assert slugify("Hello World") == "hello-world"


def test_smoke_empty():
    assert slugify("") == ""
