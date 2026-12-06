import time

def with_retries(action, attempts=3, wait=0.5):
    for attempt in range(1, attempts + 1):
        try:
            return action()
        except ConnectionError as err:
            print(f"Attempt {attempt} failed: {err}")
            if attempt == attempts:
                raise
            time.sleep(wait)
