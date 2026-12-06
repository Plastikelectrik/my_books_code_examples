import pygame


def play_with_duck(sound, music_volume=0.4, ducked=0.1):
    pygame.mixer.music.set_volume(ducked)
    sound.play()
    return pygame.time.get_ticks() + int(sound.get_length() * 1000)

# in the update step:
# if restore_at and pygame.time.get_ticks() >= restore_at:
#     pygame.mixer.music.set_volume(music_volume)
#     restore_at = None
