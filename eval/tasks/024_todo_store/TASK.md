# Task 024 — todo_store (multi-file)
The `todo` package spans two files, both buggy:
- `todo/model.py`: dataclass `TodoItem(id, title, done=False)` with `to_dict()` and `from_dict(data)` that round-trip ALL fields including `done`.
- `todo/store.py`: `TodoStore` with `add(title)` (ids start at 1 and increment), `get(id)` (missing id raises `KeyError`), `toggle(id)` flips `done`, `list_all()` in insertion order, `to_dicts()`, and classmethod `from_dicts(data)` restoring items whose next new id is `max(existing ids, default=0) + 1`.
Fix both files.
