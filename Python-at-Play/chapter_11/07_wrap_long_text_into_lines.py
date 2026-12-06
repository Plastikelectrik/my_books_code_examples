import pygame


def wrap(font, text, max_width):
    lines, current = [], ""
    for word in text.split():
        trial = f"{current} {word}".strip()
        if font.size(trial)[0] <= max_width or not current:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


pygame.init()
font = pygame.font.Font(None, 30)
print(wrap(font, "Collect the crates and avoid the rocks!", 220))
pygame.quit()
