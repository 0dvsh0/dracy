from csvrecords import csv_to_records


def test_smoke_basic():
    assert csv_to_records("a,b\n1,2") == [{"a": "1", "b": "2"}]


def test_smoke_header_only():
    assert csv_to_records("a,b") == []
