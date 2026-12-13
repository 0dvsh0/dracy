from chunks import chunk_list


def test_smoke_even_chunks():
    assert chunk_list([1, 2, 3, 4], 2) == [[1, 2], [3, 4]]


def test_smoke_size_one():
    assert chunk_list([1, 2], 1) == [[1], [2]]
