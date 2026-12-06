import pygame


def dead_zone_goal(goal, focus, size, zone):
    """Move goal so focus stays inside zone (screen space)."""
    screen = pygame.Vector2(focus) - goal
    if screen.x < zone.left:
        goal.x -= zone.left - screen.x
    elif screen.x > zone.right:
        goal.x += screen.x - zone.right
    if screen.y < zone.top:
        goal.y -= zone.top - screen.y
    elif screen.y > zone.bottom:
        goal.y += screen.y - zone.bottom
    return goal


zone = pygame.Rect(380, 170, 200, 200)
goal = pygame.Vector2(0, 0)
print(dead_zone_goal(goal, (500, 300), (960, 540), zone))
print(dead_zone_goal(goal, (700, 300), (960, 540), zone))
