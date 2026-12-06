import pygame

pygame.init()
pygame.display.set_mode((100, 100))
sheet = pygame.image.load("assets/images/coin_sheet.png")
sheet = sheet.convert_alpha()


def slice_row(sheet, frame_w, frame_h, row=0):
    count = sheet.get_width() // frame_w
    return [sheet.subsurface((i * frame_w, row * frame_h,
                              frame_w, frame_h))
            for i in range(count)]


frames = slice_row(sheet, 16, 16)
print(len(frames), frames[0].get_size())
pygame.quit()
