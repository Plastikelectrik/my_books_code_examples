class FastDarkness(Darkness):
    def __init__(self, size, depth=225, scale=2):
        small = (size[0] // scale, size[1] // scale)
        super().__init__(small, depth)
        self.scale, self.full_size = scale, size

    def draw(self, screen, lights, offset):
        s = self.scale
        small_lights = [((x / s, y / s), r // s)
                        for (x, y), r in lights]
        small_offset = (offset[0] / s, offset[1] / s)
        self.surface.fill((0, 0, 0, self.depth))
        for (x, y), radius in small_lights:
            image = self.light(radius)
            pos = (x - small_offset[0] - radius,
                   y - small_offset[1] - radius)
            self.surface.blit(image, pos,
                              special_flags=pygame.BLEND_RGBA_SUB)
        big = pygame.transform.smoothscale(self.surface,
                                           self.full_size)
        screen.blit(big, (0, 0))
