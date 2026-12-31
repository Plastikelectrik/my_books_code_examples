"""A person decides about each proposed name. The default is to hide."""


def review(names, ask=input):
    """Returns the names that stay visible. ask is replaceable for tests."""
    keep = []
    for name in names:
        answer = (
            ask(f"Hide {name!r}? [Y/n] ").strip().lower()
        )
        if answer in ("n", "no"):
            keep.append(name)
    return keep
