import pytest

from todo import TodoItem, TodoStore


def test_add_get_list_order():
    store = TodoStore()
    a = store.add("first"); b = store.add("second")
    assert (a.id, b.id) == (1, 2)
    assert store.get(2).title == "second"
    assert [i.title for i in store.list_all()] == ["first", "second"]


def test_toggle_flips_done():
    store = TodoStore(); item = store.add("x")
    assert store.toggle(item.id).done is True
    assert store.toggle(item.id).done is False


def test_get_missing_raises_keyerror():
    with pytest.raises(KeyError):
        TodoStore().get(99)


def test_roundtrip_preserves_done():
    store = TodoStore(); a = store.add("x"); store.toggle(a.id)
    restored = TodoStore.from_dicts(store.to_dicts())
    assert restored.get(a.id).done is True
    assert TodoItem.from_dict({"id": 3, "title": "t", "done": True}).done is True


def test_next_id_after_restore_uses_max_id():
    store = TodoStore.from_dicts([{"id": 2, "title": "a", "done": False}, {"id": 5, "title": "b", "done": True}])
    assert store.add("new").id == 6


def test_next_id_after_empty_restore():
    assert TodoStore.from_dicts([]).add("x").id == 1
