# debug_info.py - details to paste into a bug report
import platform
import sys

import pygame


def debug_info(game_version="1.2.0"):
    lines = [
        f"Lantern Run {game_version}",
        f"Python {platform.python_version()} ({sys.platform})",
        f"pygame-ce {pygame.version.ver}, SDL {pygame.version.SDL}",
        f"System: {platform.system()} {platform.release()}",
    ]
    return "\n".join(lines)


if __name__ == "__main__":
    print(debug_info())
