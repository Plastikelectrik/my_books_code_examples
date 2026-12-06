SAVE_VERSION = 3


def migrate(data):
    version = data.get("version", 1)
    if version < 2:
        data["best_time"] = data.pop("best", None)
    if version < 3:
        data["wins"] = data.pop("runs_completed", 0)
    data["version"] = SAVE_VERSION
    return data


print(migrate({"version": 1, "best": 50.0, "runs_completed": 4}))
