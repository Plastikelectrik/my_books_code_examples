from importlib.metadata import PackageNotFoundError, version


def game_version(name="lantern-run"):
    try:
        return version(name)
    except PackageNotFoundError:
        return "dev"


print(game_version())
