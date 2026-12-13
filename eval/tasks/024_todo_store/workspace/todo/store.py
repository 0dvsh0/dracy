from todo.model import TodoItem


class TodoStore:
    def __init__(self):
        self._items = []
        self._next_id = 1

    def add(self, title):
        item = TodoItem(id=self._next_id, title=title)
        self._next_id += 1
        self._items.append(item)
        return item

    def get(self, item_id):
        for item in self._items:
            if item.id == item_id:
                return item
        raise KeyError(item_id)

    def toggle(self, item_id):
        item = self.get(item_id)
        item.done = not item.done
        return item

    def list_all(self):
        return list(self._items)

    def to_dicts(self):
        return [item.to_dict() for item in self._items]

    @classmethod
    def from_dicts(cls, data):
        store = cls()
        store._items = [TodoItem.from_dict(d) for d in data]
        store._next_id = len(data) + 1
        return store
