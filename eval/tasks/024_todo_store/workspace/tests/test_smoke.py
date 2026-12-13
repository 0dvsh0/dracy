from todo import TodoStore


def test_smoke_add_and_toggle():
    store = TodoStore(); item = store.add("x")
    assert store.toggle(item.id).done is True


def test_smoke_ids_increment():
    store = TodoStore()
    assert store.add("a").id == 1 and store.add("b").id == 2
