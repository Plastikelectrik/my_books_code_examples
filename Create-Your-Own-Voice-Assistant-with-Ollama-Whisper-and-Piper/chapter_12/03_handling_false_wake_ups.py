if len(final_text.strip()) < 3:
    # Likely a false wake-up with no real speech captured
    await websocket.close()
    return
