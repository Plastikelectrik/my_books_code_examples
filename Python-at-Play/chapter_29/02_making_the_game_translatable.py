STRINGS = {
    "en": {"play": "Play", "options": "Options",
           "lanterns": "LANTERNS {found}/{total}"},
    "es": {"play": "Jugar", "options": "Opciones",
           "lanterns": "FAROLES {found}/{total}"},
    "pt": {"play": "Jogar"},
}


def tr(key, language="en", **values):
    text = STRINGS.get(language, {}).get(key) or STRINGS["en"][key]
    return text.format(**values)


print(tr("play", "es"))
print(tr("lanterns", "es", found=3, total=7))
print(tr("options", "pt"))
