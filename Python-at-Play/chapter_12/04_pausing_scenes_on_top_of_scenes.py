class PauseScene(Scene):
    def __init__(self, game, below):
        super().__init__(game)
        self.below = below           # the frozen play scene

    def handle_event(self, event):
        if event.type == pygame.KEYDOWN and event.key == pygame.K_p:
            self.game.change(self.below)     # resume

    def draw(self, screen):
        self.below.draw(screen)              # frozen world
        shade = pygame.Surface(screen.get_size(), pygame.SRCALPHA)
        shade.fill((0, 0, 0, 150))
        screen.blit(shade, (0, 0))
