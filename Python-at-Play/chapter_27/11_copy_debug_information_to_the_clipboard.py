from debug_info import debug_info

# in the event loop:
if event.type == pygame.KEYDOWN and event.key == pygame.K_F12:
    pygame.scrap.put_text(debug_info())
    message = "Debug info copied to clipboard"
