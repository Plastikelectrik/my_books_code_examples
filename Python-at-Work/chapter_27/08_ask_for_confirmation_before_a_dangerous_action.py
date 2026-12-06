def confirm(question: str, assume_yes: bool) -> bool:
    if assume_yes:
        return True
    answer = input(f"{question} [y/N] ")
    return answer.strip().lower() in ("y", "yes")
