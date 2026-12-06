import asyncio

class App:
    # ... __init__ and apply_settings are unchanged ...

    async def run(self):
        while self.running:
            dt = min(self.clock.tick(FPS) / 1000, 0.05)
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    self.running = False
                else:
                    self.scene.handle_event(event)
            self.scene.update(dt)
            self.scene.draw(self.screen)
            pygame.display.flip()
            await asyncio.sleep(0)       # let the browser breathe
        self.save.save()
        pygame.quit()


if __name__ == "__main__":
    asyncio.run(App().run())
