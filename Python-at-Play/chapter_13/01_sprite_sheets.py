import pygame


def slice_sheet(sheet, frame_w, frame_h):
    rows = []
    for y in range(0, sheet.get_height(), frame_h):
        row = []
        for x in range(0, sheet.get_width(), frame_w):
            row.append(sheet.subsurface((x, y, frame_w, frame_h)))
        rows.append(row)
    return rows


pygame.init()
pygame.display.set_mode((100, 100))
sheet = pygame.image.load("assets/images/hero_sheet.png")
rows = slice_sheet(sheet.convert_alpha(), 32, 32)
print(len(rows), [len(r) for r in rows])
pygame.quit()
