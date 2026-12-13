import json

from config.defaults import DEFAULTS


def load_settings(overrides=None, path=None):
    settings = dict(DEFAULTS)
    if overrides:
        settings.update(overrides)
    if path:
        with open(path, encoding="utf-8") as fh:
            settings.update(json.load(fh))
    return settings
