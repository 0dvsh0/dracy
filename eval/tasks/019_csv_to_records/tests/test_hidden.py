from csvrecords import csv_to_records


def test_multiple_rows():
    text = "name,age\nAna,30\nBo,25"
    assert csv_to_records(text) == [{"name": "Ana", "age": "30"}, {"name": "Bo", "age": "25"}]


def test_missing_trailing_field_padded():
    assert csv_to_records("a,b,c\n1,2") == [{"a": "1", "b": "2", "c": ""}]


def test_extra_fields_ignored():
    assert csv_to_records("a,b\n1,2,3") == [{"a": "1", "b": "2"}]


def test_blank_lines_skipped_and_whitespace_stripped():
    text = " a , b \n\n 1 , 2 \n\n"
    assert csv_to_records(text) == [{"a": "1", "b": "2"}]


def test_empty_and_header_only():
    assert csv_to_records("") == []
    assert csv_to_records("a,b\n") == []
