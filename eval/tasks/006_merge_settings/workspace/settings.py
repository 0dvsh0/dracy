def merge_settings(defaults, overrides):
    merged = dict(overrides)
    merged.update(defaults)
    return merged
