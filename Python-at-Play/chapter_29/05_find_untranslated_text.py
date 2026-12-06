STRINGS = {
    "en": {"play": "Play", "options": "Options", "quit": "Quit"},
    "es": {"play": "Jugar", "options": "Opciones", "quit": "Salir"},
    "pt": {"play": "Jogar"},
}

english = set(STRINGS["en"])
for language, texts in sorted(STRINGS.items()):
    missing = sorted(english - set(texts))
    done = 100 * (len(english) - len(missing)) // len(english)
    print(f"{language}: {done}% done", missing or "")
