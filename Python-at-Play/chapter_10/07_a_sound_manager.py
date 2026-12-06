from pathlib import Path

import pygame


class SoundManager:
    def __init__(self, folder, names):
        self.enabled = pygame.mixer.get_init() is not None
        self.muted = False
        self.effects_volume = 0.7
        self.sounds = {}
        if self.enabled:
            for name in names:
                path = Path(folder) / f"{name}.wav"
                self.sounds[name] = pygame.mixer.Sound(path)

    def play(self, name):
        if self.enabled and not self.muted and name in self.sounds:
            sound = self.sounds[name]
            sound.set_volume(self.effects_volume)
            sound.play()

    def toggle_mute(self):
        self.muted = not self.muted
        if self.enabled:
            pygame.mixer.music.set_volume(0 if self.muted else 0.4)


pygame.init()
audio = SoundManager("assets/sounds", ["coin", "hit"])
audio.play("coin")
audio.toggle_mute()
print(sorted(audio.sounds), audio.muted)
pygame.quit()
