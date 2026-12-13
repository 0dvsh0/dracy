from urlhost import extract_hostname


def test_scheme_userinfo_port_path_query():
    assert extract_hostname("https://User@Example.COM:8443/p?q=1") == "example.com"


def test_no_scheme():
    assert extract_hostname("example.com/path") == "example.com"


def test_localhost_with_port():
    assert extract_hostname("localhost:8000/x") == "localhost"


def test_subdomain_and_case():
    assert extract_hostname("HTTP://API.Example.com/v1/users") == "api.example.com"


def test_bare_host():
    assert extract_hostname("example.com") == "example.com"


def test_https_host_only():
    assert extract_hostname("https://example.com") == "example.com"
