pads = {}
for event in pygame.event.get():
    if event.type == pygame.JOYDEVICEADDED:
        pad = pygame.joystick.Joystick(event.device_index)
        pads[pad.get_instance_id()] = pad
    elif event.type == pygame.JOYDEVICEREMOVED:
        pads.pop(event.instance_id, None)
