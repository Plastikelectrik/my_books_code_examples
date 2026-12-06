from collections import defaultdict

listeners = defaultdict(list)


def subscribe(name, function):
    listeners[name].append(function)


def publish(name, **data):
    for function in listeners[name]:
        function(**data)


subscribe("lantern", lambda count: print("sound: coin"))
subscribe("lantern", lambda count: print(f"light grows ({count})"))
publish("lantern", count=3)
