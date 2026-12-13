from urlhost import extract_hostname


def test_smoke_with_scheme():
    assert extract_hostname("https://example.com/path") == "example.com"


def test_smoke_with_port():
    assert extract_hostname("http://example.com:8000/") == "example.com"
