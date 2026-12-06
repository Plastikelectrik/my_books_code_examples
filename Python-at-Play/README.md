# Python at Play — Code Examples

Companion code for the book **Python at Play: The Beginner’s Guide to Building Open-Source Games** (Pygame, Game Design, and Real Projects You Can Share), by Óscar Gómez Fernández.

This folder contains every code listing from the book (339 files), organised by chapter: the programs, the terminal commands, and the contents of other files such as level maps, configuration files and GitHub Actions workflows. Program output boxes are not included. Each file starts with the listing number inside its chapter, followed by the file name used in the book or the name of the section where the listing appears.

## What you need

- Python 3.10 or later (the book uses Python 3.12)
- **pygame-ce** 2.5 or later: `python -m pip install pygame-ce` (Chapter 2)
- A code editor; the book uses Visual Studio Code

## Getting started

1. Create a `my-games` folder and a virtual environment, as explained in Chapter 2.
2. Copy [`appendix_d/02_make_assets.py`](appendix_d/02_make_assets.py) into `my-games` as `make_assets.py` and run it once with `python make_assets.py`. It creates the `assets/` folder with all the images, sounds and levels the examples use (released under CC0).
3. Copy any example into `my-games` and run it from there, so it can find the `assets/` folder.

## Multi-file projects

From Chapter 12 onwards, the larger games are split into several modules (for example `level.py`, `ui.py` or `effects.py`). To run them, copy the files of that version into the same folder and **remove the number prefix**, so `08_level.py` becomes `level.py`. The book explains which files belong to each version of the game.

Some listings are short snippets that show only the lines to add or change in an earlier program. The text next to them in the book says where they go.

| File type | Contents |
|---|---|
| `.py` | Python and pygame-ce code |
| `.sh` | Commands to type in the terminal |
| `.txt` | Level maps, project layouts, templates and other plain files |
| `.toml` | `pyproject.toml` and similar configuration files |
| `.yml` | GitHub Actions workflows |
| `.json` | Data files such as settings or saves |

## Contents

### Chapter 1: Why Make Games with Python?

| File | Book section |
|---|---|
| [`01_pygame_ce_your_toolkit.py`](chapter_01/01_pygame_ce_your_toolkit.py) | pygame-ce: Your Toolkit |
| [`02_check_that_python_is_ready_for_game_development.py`](chapter_01/02_check_that_python_is_ready_for_game_development.py) | Recipes — Check that Python is ready for game development |
| [`03_write_a_game_idea_on_one_card.txt`](chapter_01/03_write_a_game_idea_on_one_card.txt) | Recipes — Write a game idea on one card |
| [`04_keep_a_development_log.txt`](chapter_01/04_keep_a_development_log.txt) | Recipes — Keep a development log |

### Chapter 2: Setting Up Your Game Studio

| File | Book section |
|---|---|
| [`01_installing_python.sh`](chapter_02/01_installing_python.sh) | Installing Python |
| [`02_a_project_folder_and_a_virtual_environment.sh`](chapter_02/02_a_project_folder_and_a_virtual_environment.sh) | A Project Folder and a Virtual Environment |
| [`03_a_project_folder_and_a_virtual_environment.sh`](chapter_02/03_a_project_folder_and_a_virtual_environment.sh) | A Project Folder and a Virtual Environment |
| [`04_installing_pygame_ce.sh`](chapter_02/04_installing_pygame_ce.sh) | Installing pygame-ce |
| [`05_installing_pygame_ce.sh`](chapter_02/05_installing_pygame_ce.sh) | Installing pygame-ce |
| [`06_is_it_really_the_community_edition.py`](chapter_02/06_is_it_really_the_community_edition.py) | Installing pygame-ce — Is it really the Community Edition? |
| [`07_hello_window.py`](chapter_02/07_hello_window.py) | Your First Window |
| [`08_your_first_window.sh`](chapter_02/08_your_first_window.sh) | Your First Window |
| [`09_seeing_what_pygame_can_do.sh`](chapter_02/09_seeing_what_pygame_can_do.sh) | Seeing What pygame Can Do |
| [`10_placeholder_assets.sh`](chapter_02/10_placeholder_assets.sh) | Placeholder Assets |
| [`11_placeholder_assets.txt`](chapter_02/11_placeholder_assets.txt) | Placeholder Assets |
| [`12_version_control_from_day_one.sh`](chapter_02/12_version_control_from_day_one.sh) | Version Control from Day One |
| [`13_check_every_dependency_in_one_script.py`](chapter_02/13_check_every_dependency_in_one_script.py) | Recipes — Check every dependency in one script |
| [`14_hide_the_pygame_greeting.py`](chapter_02/14_hide_the_pygame_greeting.py) | Recipes — Hide the pygame greeting |
| [`15_run_a_game_without_a_window.py`](chapter_02/15_run_a_game_without_a_window.py) | Recipes — Run a game without a window |
| [`16_studio_checkin.py`](chapter_02/16_studio_checkin.py) | Build It: The Studio Check-In |

### Chapter 3: The Game Loop

| File | Book section |
|---|---|
| [`01_opening_a_window.py`](chapter_03/01_opening_a_window.py) | Opening a Window |
| [`02_events_listening_to_the_player.py`](chapter_03/02_events_listening_to_the_player.py) | Events: Listening to the Player |
| [`03_keeping_a_steady_speed_with_clock.py`](chapter_03/03_keeping_a_steady_speed_with_clock.py) | Keeping a Steady Speed with Clock |
| [`04_measuring_frames_per_second.py`](chapter_03/04_measuring_frames_per_second.py) | Keeping a Steady Speed with Clock — Measuring frames per second |
| [`05_skeleton.py`](chapter_03/05_skeleton.py) | Structuring a Game Script |
| [`06_pause_the_game_with_a_key.py`](chapter_03/06_pause_the_game_with_a_key.py) | Recipes — Pause the game with a key |
| [`07_run_a_timer_without_blocking.py`](chapter_03/07_run_a_timer_without_blocking.py) | Recipes — Run a timer without blocking |
| [`08_toggle_fullscreen.py`](chapter_03/08_toggle_fullscreen.py) | Recipes — Toggle fullscreen |
| [`09_bounce_duel.py`](chapter_03/09_bounce_duel.py) | Build It: Bounce Duel, Version 0.1 |

### Chapter 4: Coordinates, Shapes, and Colors

| File | Book section |
|---|---|
| [`01_colors.py`](chapter_04/01_colors.py) | Colors |
| [`02_drawing_shapes.py`](chapter_04/02_drawing_shapes.py) | Drawing Shapes |
| [`03_pygame_rect_the_most_useful_object_in_pygame.py`](chapter_04/03_pygame_rect_the_most_useful_object_in_pygame.py) | pygame.Rect: The Most Useful Object in pygame |
| [`04_pygame_rect_the_most_useful_object_in_pygame.py`](chapter_04/04_pygame_rect_the_most_useful_object_in_pygame.py) | pygame.Rect: The Most Useful Object in pygame |
| [`05_surfaces_and_blit.py`](chapter_04/05_surfaces_and_blit.py) | Surfaces and blit() |
| [`06_surfaces_and_blit.py`](chapter_04/06_surfaces_and_blit.py) | Surfaces and blit() |
| [`07_transparency.py`](chapter_04/07_transparency.py) | Surfaces and blit() — Transparency |
| [`08_drawing_text.py`](chapter_04/08_drawing_text.py) | Drawing Text |
| [`09_draw_a_health_bar.py`](chapter_04/09_draw_a_health_bar.py) | Recipes — Draw a health bar |
| [`10_make_a_lighter_and_darker_shade_of_a_color.py`](chapter_04/10_make_a_lighter_and_darker_shade_of_a_color.py) | Recipes — Make a lighter and darker shade of a color |
| [`11_draw_a_grid_for_debugging.py`](chapter_04/11_draw_a_grid_for_debugging.py) | Recipes — Draw a grid for debugging |
| [`12_bounce_duel.py`](chapter_04/12_bounce_duel.py) | Build It: Bounce Duel, Version 0.2 |

### Chapter 5: Movement, Velocity, and Delta Time

| File | Book section |
|---|---|
| [`01_delta_time.py`](chapter_05/01_delta_time.py) | Delta Time |
| [`02_delta_time.py`](chapter_05/02_delta_time.py) | Delta Time |
| [`03_guarding_against_huge_dt_values.py`](chapter_05/03_guarding_against_huge_dt_values.py) | Delta Time — Guarding against huge dt values |
| [`04_vectors_direction_and_speed_together.py`](chapter_05/04_vectors_direction_and_speed_together.py) | Vectors: Direction and Speed Together |
| [`05_normalizing_directions.py`](chapter_05/05_normalizing_directions.py) | Vectors: Direction and Speed Together — Normalizing directions |
| [`06_floats_for_position_rects_for_drawing.py`](chapter_05/06_floats_for_position_rects_for_drawing.py) | Floats for Position, Rects for Drawing |
| [`07_bouncing_off_walls.py`](chapter_05/07_bouncing_off_walls.py) | Bouncing off Walls |
| [`08_acceleration_and_friction.py`](chapter_05/08_acceleration_and_friction.py) | Acceleration and Friction |
| [`09_move_towards_a_target_at_constant_speed.py`](chapter_05/09_move_towards_a_target_at_constant_speed.py) | Recipes — Move towards a target at constant speed |
| [`10_smoothly_follow_with_easing.py`](chapter_05/10_smoothly_follow_with_easing.py) | Recipes — Smoothly follow with easing |
| [`11_launch_in_a_random_direction.py`](chapter_05/11_launch_in_a_random_direction.py) | Recipes — Launch in a random direction |
| [`12_bounce_duel.py`](chapter_05/12_bounce_duel.py) | Build It: Bounce Duel, Version 0.3 |

### Chapter 6: Keyboard, Mouse, and Gamepad

| File | Book section |
|---|---|
| [`01_two_ways_to_read_the_keyboard.py`](chapter_06/01_two_ways_to_read_the_keyboard.py) | Two Ways to Read the Keyboard |
| [`02_building_a_direction_from_keys.py`](chapter_06/02_building_a_direction_from_keys.py) | Two Ways to Read the Keyboard — Building a direction from keys |
| [`03_key_maps_controls_as_data.py`](chapter_06/03_key_maps_controls_as_data.py) | Key Maps: Controls as Data |
| [`04_the_mouse.py`](chapter_06/04_the_mouse.py) | The Mouse |
| [`05_gamepads.py`](chapter_06/05_gamepads.py) | Gamepads |
| [`06_gamepads.py`](chapter_06/06_gamepads.py) | Gamepads |
| [`07_reading_a_stick_with_a_dead_zone.py`](chapter_06/07_reading_a_stick_with_a_dead_zone.py) | Gamepads — Reading a stick, with a dead zone |
| [`08_keeping_objects_on_screen.py`](chapter_06/08_keeping_objects_on_screen.py) | Keeping Objects on Screen |
| [`09_detect_a_double_tap.py`](chapter_06/09_detect_a_double_tap.py) | Recipes — Detect a double tap |
| [`10_make_a_clickable_button.py`](chapter_06/10_make_a_clickable_button.py) | Recipes — Make a clickable button |
| [`11_accept_keyboard_or_gamepad_for_the_same_action.py`](chapter_06/11_accept_keyboard_or_gamepad_for_the_same_action.py) | Recipes — Accept keyboard or gamepad for the same action |
| [`12_bounce_duel.py`](chapter_06/12_bounce_duel.py) | Build It: Bounce Duel, Version 0.4 |

### Chapter 7: Images and Sprites

| File | Book section |
|---|---|
| [`01_loading_images.py`](chapter_07/01_loading_images.py) | Loading Images |
| [`02_convert_and_convert_alpha.py`](chapter_07/02_convert_and_convert_alpha.py) | Loading Images — convert() and convert_alpha() |
| [`03_finding_files_reliably.py`](chapter_07/03_finding_files_reliably.py) | Finding Files Reliably |
| [`04_a_small_loading_helper.py`](chapter_07/04_a_small_loading_helper.py) | Finding Files Reliably — A small loading helper |
| [`05_transforming_images.py`](chapter_07/05_transforming_images.py) | Transforming Images |
| [`06_rotating_without_drifting.py`](chapter_07/06_rotating_without_drifting.py) | Transforming Images — Rotating without drifting |
| [`07_keeping_a_credits_file.txt`](chapter_07/07_keeping_a_credits_file.txt) | Where Game Art Comes From — Keeping a credits file |
| [`08_cut_frames_out_of_a_sprite_sheet.py`](chapter_07/08_cut_frames_out_of_a_sprite_sheet.py) | Recipes — Cut frames out of a sprite sheet |
| [`09_tint_a_sprite_to_show_damage.py`](chapter_07/09_tint_a_sprite_to_show_damage.py) | Recipes — Tint a sprite to show damage |
| [`10_upscale_tiny_pixel_art_crisply.py`](chapter_07/10_upscale_tiny_pixel_art_crisply.py) | Recipes — Upscale tiny pixel art crisply |
| [`11_bounce_duel.py`](chapter_07/11_bounce_duel.py) | Build It: Bounce Duel, Version 0.5 |

### Chapter 8: Collisions

| File | Book section |
|---|---|
| [`01_rectangle_collisions.py`](chapter_08/01_rectangle_collisions.py) | Rectangle Collisions |
| [`02_other_rect_collision_tools.py`](chapter_08/02_other_rect_collision_tools.py) | Rectangle Collisions — Other Rect collision tools |
| [`03_circles_and_distance.py`](chapter_08/03_circles_and_distance.py) | Circles and Distance |
| [`04_pixel_perfect_collisions_with_masks.py`](chapter_08/04_pixel_perfect_collisions_with_masks.py) | Pixel-Perfect Collisions with Masks |
| [`05_collision_response_bouncing_off_paddles.py`](chapter_08/05_collision_response_bouncing_off_paddles.py) | Collision Response: Bouncing off Paddles |
| [`06_avoiding_the_stuck_ball_bug.py`](chapter_08/06_avoiding_the_stuck_ball_bug.py) | Collision Response: Bouncing off Paddles — Avoiding the "stuck ball" bug |
| [`07_tunneling.py`](chapter_08/07_tunneling.py) | Collision Response: Bouncing off Paddles — Tunneling |
| [`08_find_which_side_of_a_box_was_hit.py`](chapter_08/08_find_which_side_of_a_box_was_hit.py) | Recipes — Find which side of a box was hit |
| [`09_shrink_a_hitbox.py`](chapter_08/09_shrink_a_hitbox.py) | Recipes — Shrink a hitbox |
| [`10_draw_hitboxes_for_debugging.py`](chapter_08/10_draw_hitboxes_for_debugging.py) | Recipes — Draw hitboxes for debugging |
| [`11_bounce_duel.py`](chapter_08/11_bounce_duel.py) | Build It: Bounce Duel 1.0 |

### Chapter 9: Organizing Games with Classes and Sprites

| File | Book section |
|---|---|
| [`01_a_class_from_scratch.py`](chapter_09/01_a_class_from_scratch.py) | A Class from Scratch |
| [`02_pygame_sprites.py`](chapter_09/02_pygame_sprites.py) | pygame Sprites |
| [`03_sprite_groups.py`](chapter_09/03_sprite_groups.py) | Sprite Groups |
| [`04_collisions_between_sprites.py`](chapter_09/04_collisions_between_sprites.py) | Collisions Between Sprites |
| [`05_spawning_objects_over_time.py`](chapter_09/05_spawning_objects_over_time.py) | Spawning Objects Over Time |
| [`06_draw_sprites_in_a_chosen_order.py`](chapter_09/06_draw_sprites_in_a_chosen_order.py) | Recipes — Draw sprites in a chosen order |
| [`07_remove_sprites_that_leave_the_screen.py`](chapter_09/07_remove_sprites_that_leave_the_screen.py) | Recipes — Remove sprites that leave the screen |
| [`08_give_each_sprite_a_precise_position.py`](chapter_09/08_give_each_sprite_a_precise_position.py) | Recipes — Give each sprite a precise position |
| [`09_star_courier.py`](chapter_09/09_star_courier.py) | Build It: Star Courier, Version 0.1 |

### Chapter 10: Sound and Music

| File | Book section |
|---|---|
| [`01_the_mixer.py`](chapter_10/01_the_mixer.py) | The Mixer |
| [`02_sound_effects.py`](chapter_10/02_sound_effects.py) | Sound Effects |
| [`03_channels.py`](chapter_10/03_channels.py) | Sound Effects — Channels |
| [`04_channels.py`](chapter_10/04_channels.py) | Sound Effects — Channels |
| [`05_stereo_panning.py`](chapter_10/05_stereo_panning.py) | Sound Effects — Stereo panning |
| [`06_background_music.py`](chapter_10/06_background_music.py) | Background Music |
| [`07_a_sound_manager.py`](chapter_10/07_a_sound_manager.py) | A Sound Manager |
| [`08_stop_a_sound_from_spamming.py`](chapter_10/08_stop_a_sound_from_spamming.py) | Recipes — Stop a sound from spamming |
| [`09_add_variety_with_sound_variants.py`](chapter_10/09_add_variety_with_sound_variants.py) | Recipes — Add variety with sound variants |
| [`10_duck_the_music_during_important_sounds.py`](chapter_10/10_duck_the_music_during_important_sounds.py) | Recipes — Duck the music during important sounds |
| [`11_star_courier.py`](chapter_10/11_star_courier.py) | Build It: Star Courier, Version 0.2 |
| [`12_build_it_star_courier_version_0_2.py`](chapter_10/12_build_it_star_courier_version_0_2.py) | Build It: Star Courier, Version 0.2 |

### Chapter 11: Text, HUD, and Menus

| File | Book section |
|---|---|
| [`01_fonts.py`](chapter_11/01_fonts.py) | Fonts |
| [`02_rendering_and_aligning_text.py`](chapter_11/02_rendering_and_aligning_text.py) | Rendering and Aligning Text |
| [`03_caching_rendered_text.py`](chapter_11/03_caching_rendered_text.py) | Rendering and Aligning Text — Caching rendered text |
| [`04_readable_text_shadows_and_outlines.py`](chapter_11/04_readable_text_shadows_and_outlines.py) | Rendering and Aligning Text — Readable text: shadows and outlines |
| [`05_menus.py`](chapter_11/05_menus.py) | Menus |
| [`06_floating_score_popups.py`](chapter_11/06_floating_score_popups.py) | Recipes — Floating score popups |
| [`07_wrap_long_text_into_lines.py`](chapter_11/07_wrap_long_text_into_lines.py) | Recipes — Wrap long text into lines |
| [`08_show_the_controls_on_screen.py`](chapter_11/08_show_the_controls_on_screen.py) | Recipes — Show the controls on screen |
| [`09_ui.py`](chapter_11/09_ui.py) | Build It: The Lantern Pixel UI Module |

### Chapter 12: Game States and Scenes

| File | Book section |
|---|---|
| [`01_the_scene_pattern.py`](chapter_12/01_the_scene_pattern.py) | The Scene Pattern |
| [`02_the_scene_pattern.py`](chapter_12/02_the_scene_pattern.py) | The Scene Pattern |
| [`03_changing_scenes.py`](chapter_12/03_changing_scenes.py) | The Scene Pattern — Changing scenes |
| [`04_pausing_scenes_on_top_of_scenes.py`](chapter_12/04_pausing_scenes_on_top_of_scenes.py) | Pausing: Scenes on Top of Scenes |
| [`05_splitting_the_game_into_modules.txt`](chapter_12/05_splitting_the_game_into_modules.txt) | Splitting the Game into Modules |
| [`06_fade_between_scenes.py`](chapter_12/06_fade_between_scenes.py) | Recipes — Fade between scenes |
| [`07_a_stack_of_scenes.py`](chapter_12/07_a_stack_of_scenes.py) | Recipes — A stack of scenes |
| [`08_remember_the_best_score.py`](chapter_12/08_remember_the_best_score.py) | Recipes — Remember the best score |
| [`09_courier_objects.py`](chapter_12/09_courier_objects.py) | Build It: Star Courier, Version 0.3 |
| [`10_star_courier.py`](chapter_12/10_star_courier.py) | Build It: Star Courier, Version 0.3 |

### Chapter 13: Animation and Sprite Sheets

| File | Book section |
|---|---|
| [`01_sprite_sheets.py`](chapter_13/01_sprite_sheets.py) | Sprite Sheets |
| [`02_choosing_the_frame_from_time.py`](chapter_13/02_choosing_the_frame_from_time.py) | Choosing the Frame from Time |
| [`03_a_reusable_animation_class.py`](chapter_13/03_a_reusable_animation_class.py) | A Reusable Animation Class |
| [`04_one_shot_effects_explosions.py`](chapter_13/04_one_shot_effects_explosions.py) | One-Shot Effects: Explosions |
| [`05_switching_animations_by_state.py`](chapter_13/05_switching_animations_by_state.py) | Switching Animations by State |
| [`06_facing_left_and_right.py`](chapter_13/06_facing_left_and_right.py) | Switching Animations by State — Facing left and right |
| [`07_tweens_animation_without_frames.py`](chapter_13/07_tweens_animation_without_frames.py) | Tweens: Animation Without Frames |
| [`08_blink_during_invulnerability.py`](chapter_13/08_blink_during_invulnerability.py) | Recipes — Blink during invulnerability |
| [`09_bob_a_pickup_up_and_down.py`](chapter_13/09_bob_a_pickup_up_and_down.py) | Recipes — Bob a pickup up and down |
| [`10_squash_on_landing.py`](chapter_13/10_squash_on_landing.py) | Recipes — Squash on landing |
| [`11_courier_fx.py`](chapter_13/11_courier_fx.py) | Build It: Star Courier 1.0 |
| [`12_star_courier.py`](chapter_13/12_star_courier.py) | Build It: Star Courier 1.0 |

### Chapter 14: Tile Maps and Levels

| File | Book section |
|---|---|
| [`01_a_level_as_a_text_file.txt`](chapter_14/01_a_level_as_a_text_file.txt) | A Level as a Text File |
| [`02_grid_and_pixel_coordinates.py`](chapter_14/02_grid_and_pixel_coordinates.py) | Grid and Pixel Coordinates |
| [`03_settings.py`](chapter_14/03_settings.py) | Settings in One Place |
| [`04_level.py`](chapter_14/04_level.py) | The Level Class |
| [`05_validate_a_level_file.py`](chapter_14/05_validate_a_level_file.py) | Recipes — Validate a level file |
| [`06_load_a_tiled_json_map.py`](chapter_14/06_load_a_tiled_json_map.py) | Recipes — Load a Tiled JSON map |
| [`07_pre_render_a_static_level.py`](chapter_14/07_pre_render_a_static_level.py) | Recipes — Pre-render a static level |
| [`08_lantern_run.py`](chapter_14/08_lantern_run.py) | Build It: Lantern Run, Version 0.1 |

### Chapter 15: Platformer Physics

| File | Book section |
|---|---|
| [`01_gravity_and_jumping.py`](chapter_15/01_gravity_and_jumping.py) | Gravity and Jumping |
| [`02_terminal_velocity.py`](chapter_15/02_terminal_velocity.py) | Gravity and Jumping — Terminal velocity |
| [`03_colliding_with_tiles_one_axis_at_a_time.py`](chapter_15/03_colliding_with_tiles_one_axis_at_a_time.py) | Colliding with Tiles, One Axis at a Time |
| [`04_running_acceleration_and_friction.py`](chapter_15/04_running_acceleration_and_friction.py) | Running: Acceleration and Friction |
| [`05_making_jumps_feel_fair.py`](chapter_15/05_making_jumps_feel_fair.py) | Making Jumps Feel Fair |
| [`06_anim.py`](chapter_15/06_anim.py) | Animating the Hero |
| [`07_player.py`](chapter_15/07_player.py) | The Player Class |
| [`08_calculate_jump_height_and_airtime.py`](chapter_15/08_calculate_jump_height_and_airtime.py) | Recipes — Calculate jump height and airtime |
| [`09_one_way_platforms.py`](chapter_15/09_one_way_platforms.py) | Recipes — One-way platforms |
| [`10_wall_slide_and_wall_jump.py`](chapter_15/10_wall_slide_and_wall_jump.py) | Recipes — Wall slide and wall jump |
| [`11_lantern_run.py`](chapter_15/11_lantern_run.py) | Build It: Lantern Run, Version 0.2 |

### Chapter 16: Cameras and Scrolling Worlds

| File | Book section |
|---|---|
| [`01_world_space_and_screen_space.py`](chapter_16/01_world_space_and_screen_space.py) | World Space and Screen Space |
| [`02_following_smoothly.py`](chapter_16/02_following_smoothly.py) | Following Smoothly |
| [`03_following_smoothly.py`](chapter_16/03_following_smoothly.py) | Following Smoothly |
| [`04_staying_inside_the_level.py`](chapter_16/04_staying_inside_the_level.py) | Staying Inside the Level |
| [`05_screen_shake.py`](chapter_16/05_screen_shake.py) | Screen Shake |
| [`06_camera.py`](chapter_16/06_camera.py) | The Camera Class |
| [`07_the_camera_class.py`](chapter_16/07_the_camera_class.py) | The Camera Class |
| [`08_backdrop.py`](chapter_16/08_backdrop.py) | Parallax: Depth in Two Dimensions |
| [`09_a_dead_zone_camera.py`](chapter_16/09_a_dead_zone_camera.py) | Recipes — A dead-zone camera |
| [`10_zoom_with_a_render_surface.py`](chapter_16/10_zoom_with_a_render_surface.py) | Recipes — Zoom with a render surface |
| [`11_minimap.py`](chapter_16/11_minimap.py) | Recipes — Minimap |
| [`12_lantern_run.py`](chapter_16/12_lantern_run.py) | Build It: Lantern Run, Version 0.3 |

### Chapter 17: Enemies and Simple AI

| File | Book section |
|---|---|
| [`01_finite_state_machines.py`](chapter_17/01_finite_state_machines.py) | Finite State Machines |
| [`02_sensing_the_world.py`](chapter_17/02_sensing_the_world.py) | Sensing the World |
| [`03_enemies.py`](chapter_17/03_enemies.py) | The Slime Class |
| [`04_the_slime_class.py`](chapter_17/04_the_slime_class.py) | The Slime Class |
| [`05_stomp_or_hit.py`](chapter_17/05_stomp_or_hit.py) | Stomp or Hit? |
| [`06_lives_and_recovery_time.py`](chapter_17/06_lives_and_recovery_time.py) | Stomp or Hit? — Lives and recovery time |
| [`07_path_finding_with_breadth_first_search.py`](chapter_17/07_path_finding_with_breadth_first_search.py) | Recipes — Path finding with breadth-first search |
| [`08_recalculating_paths_efficiently.py`](chapter_17/08_recalculating_paths_efficiently.py) | Recipes — Recalculating paths efficiently |
| [`09_a_flying_enemy_that_swoops.py`](chapter_17/09_a_flying_enemy_that_swoops.py) | Recipes — A flying enemy that swoops |
| [`10_lantern_run.py`](chapter_17/10_lantern_run.py) | Build It: Lantern Run, Version 0.4 |

### Chapter 18: Effects, Lighting, and Polish: Lantern Run 1.0

| File | Book section |
|---|---|
| [`01_particles.py`](chapter_18/01_particles.py) | Particles |
| [`02_light_and_darkness.py`](chapter_18/02_light_and_darkness.py) | Light and Darkness |
| [`03_effects.py`](chapter_18/03_effects.py) | The Effects Module |
| [`04_events_not_tangles.py`](chapter_18/04_events_not_tangles.py) | Events, Not Tangles |
| [`05_hit_stop.py`](chapter_18/05_hit_stop.py) | Recipes — Hit-stop |
| [`06_flash_a_sprite_white.py`](chapter_18/06_flash_a_sprite_white.py) | Recipes — Flash a sprite white |
| [`07_a_tiny_event_bus.py`](chapter_18/07_a_tiny_event_bus.py) | Recipes — A tiny event bus |
| [`08_easing_for_interface_animations.py`](chapter_18/08_easing_for_interface_animations.py) | Recipes — Easing for interface animations |
| [`09_lantern_run.py`](chapter_18/09_lantern_run.py) | Build It: Lantern Run 1.0 |

### Chapter 19: Saving Progress and Settings

| File | Book section |
|---|---|
| [`01_json_a_format_everyone_understands.py`](chapter_19/01_json_a_format_everyone_understands.py) | JSON: A Format Everyone Understands |
| [`02_saving_safely.py`](chapter_19/02_saving_safely.py) | Saving Safely |
| [`03_missing_damaged_and_old_files.py`](chapter_19/03_missing_damaged_and_old_files.py) | Saving Safely — Missing, damaged, and old files |
| [`04_storage.py`](chapter_19/04_storage.py) | The Storage Module |
| [`05_the_storage_module.py`](chapter_19/05_the_storage_module.py) | The Storage Module |
| [`06_save_star_couriers_best_score.py`](chapter_19/06_save_star_couriers_best_score.py) | Recipes — Save Star Courier's best score |
| [`07_rebindable_controls.py`](chapter_19/07_rebindable_controls.py) | Recipes — Rebindable controls |
| [`08_snapshot_a_level_in_progress.py`](chapter_19/08_snapshot_a_level_in_progress.py) | Recipes — Snapshot a level in progress |
| [`09_toggle_fullscreen_safely.py`](chapter_19/09_toggle_fullscreen_safely.py) | Recipes — Toggle fullscreen safely |
| [`10_main.py`](chapter_19/10_main.py) | Build It: Lantern Run, Version 1.1 |

### Chapter 20: Game Design Fundamentals

| File | Book section |
|---|---|
| [`01_designing_lantern_runs_second_level.txt`](chapter_20/01_designing_lantern_runs_second_level.txt) | Designing Lantern Run's Second Level |
| [`02_the_one_page_design_document.txt`](chapter_20/02_the_one_page_design_document.txt) | The One-Page Design Document |
| [`03_a_difficulty_ramp.py`](chapter_20/03_a_difficulty_ramp.py) | Recipes — A difficulty ramp |
| [`04_weighted_random_choices.py`](chapter_20/04_weighted_random_choices.py) | Recipes — Weighted random choices |
| [`05_avoid_unfair_randomness.py`](chapter_20/05_avoid_unfair_randomness.py) | Recipes — Avoid unfair randomness |
| [`06_check_level.py`](chapter_20/06_check_level.py) | Build It: A Level Checker and a Level Player |
| [`07_build_it_a_level_checker_and_a_level_player.py`](chapter_20/07_build_it_a_level_checker_and_a_level_player.py) | Build It: A Level Checker and a Level Player |
| [`08_play_level.py`](chapter_20/08_play_level.py) | Build It: A Level Checker and a Level Player |

### Chapter 21: Balancing and Playtesting

| File | Book section |
|---|---|
| [`01_numbers_belong_in_data.json`](chapter_21/01_numbers_belong_in_data.json) | Numbers Belong in Data |
| [`02_tuning.py`](chapter_21/02_tuning.py) | Numbers Belong in Data |
| [`03_numbers_belong_in_data.py`](chapter_21/03_numbers_belong_in_data.py) | Numbers Belong in Data |
| [`04_watcher.py`](chapter_21/04_watcher.py) | Numbers Belong in Data — Reloading while the game runs |
| [`05_playtest.py`](chapter_21/05_playtest.py) | Recording What Happens |
| [`06_analyzing_the_data.py`](chapter_21/06_analyzing_the_data.py) | Analyzing the Data |
| [`07_game_speed_as_an_assist_option.py`](chapter_21/07_game_speed_as_an_assist_option.py) | Recipes — Game speed as an assist option |
| [`08_compare_two_versions_of_a_value.py`](chapter_21/08_compare_two_versions_of_a_value.py) | Recipes — Compare two versions of a value |
| [`09_summarize_run_times.py`](chapter_21/09_summarize_run_times.py) | Recipes — Summarize run times |
| [`10_playtest_build.py`](chapter_21/10_playtest_build.py) | Build It: A Playtest Build |

### Chapter 22: Performance and Profiling

| File | Book section |
|---|---|
| [`01_the_frame_budget.py`](chapter_22/01_the_frame_budget.py) | The Frame Budget |
| [`02_measure_before_you_optimize.py`](chapter_22/02_measure_before_you_optimize.py) | Measure Before You Optimize |
| [`03_measure_before_you_optimize.py`](chapter_22/03_measure_before_you_optimize.py) | Measure Before You Optimize |
| [`04_finding_the_slow_parts_with_a_profiler.py`](chapter_22/04_finding_the_slow_parts_with_a_profiler.py) | Finding the Slow Parts with a Profiler |
| [`05_fixing_the_darkness_overlay.py`](chapter_22/05_fixing_the_darkness_overlay.py) | Common Pygame Performance Problems — Fixing the darkness overlay |
| [`06_a_spatial_grid_for_many_objects.py`](chapter_22/06_a_spatial_grid_for_many_objects.py) | Recipes — A spatial grid for many objects |
| [`07_cache_rendered_text.py`](chapter_22/07_cache_rendered_text.py) | Recipes — Cache rendered text |
| [`08_pre_render_static_layers.py`](chapter_22/08_pre_render_static_layers.py) | Recipes — Pre-render static layers |
| [`09_perf.py`](chapter_22/09_perf.py) | Build It: A Performance Overlay and a Benchmark |
| [`10_lantern_perf.py`](chapter_22/10_lantern_perf.py) | Build It: A Performance Overlay and a Benchmark |
| [`11_benchmark.py`](chapter_22/11_benchmark.py) | Build It: A Performance Overlay and a Benchmark |

### Chapter 23: Automated Testing for Games

| File | Book section |
|---|---|
| [`01_getting_started_with_pytest.sh`](chapter_23/01_getting_started_with_pytest.sh) | Getting Started with pytest |
| [`02_test_math_helpers.py`](chapter_23/02_test_math_helpers.py) | Getting Started with pytest |
| [`03_getting_started_with_pytest.sh`](chapter_23/03_getting_started_with_pytest.sh) | Getting Started with pytest |
| [`04_conftest.py`](chapter_23/04_conftest.py) | Testing Pygame Code Without a Window |
| [`05_test_level.py`](chapter_23/05_test_level.py) | Testing Levels |
| [`06_test_player.py`](chapter_23/06_test_player.py) | Testing Physics by Simulation |
| [`07_test_enemies.py`](chapter_23/07_test_enemies.py) | Testing Rules, Saving, and AI |
| [`08_test_storage.py`](chapter_23/08_test_storage.py) | Testing Rules, Saving, and AI |
| [`09_running_the_whole_suite.sh`](chapter_23/09_running_the_whole_suite.sh) | Running the Whole Suite |
| [`10_running_the_whole_suite.sh`](chapter_23/10_running_the_whole_suite.sh) | Running the Whole Suite |
| [`11_test_the_whole_game_loop_headless.py`](chapter_23/11_test_the_whole_game_loop_headless.py) | Recipes — Test the whole game loop headless |
| [`12_fake_randomness_for_reliable_tests.py`](chapter_23/12_fake_randomness_for_reliable_tests.py) | Recipes — Fake randomness for reliable tests |
| [`13_test_that_every_level_is_valid.py`](chapter_23/13_test_that_every_level_is_valid.py) | Recipes — Test that every level is valid |
| [`14_build_it_lantern_runs_test_suite.sh`](chapter_23/14_build_it_lantern_runs_test_suite.sh) | Build It: Lantern Run's Test Suite |

### Chapter 24: Packaging and Distribution

| File | Book section |
|---|---|
| [`01_describing_the_project_pyproject_toml.toml`](chapter_24/01_describing_the_project_pyproject_toml.toml) | Describing the Project: pyproject.toml |
| [`02_describing_the_project_pyproject_toml.sh`](chapter_24/02_describing_the_project_pyproject_toml.sh) | Describing the Project: pyproject.toml |
| [`03_version_numbers.py`](chapter_24/03_version_numbers.py) | Describing the Project: pyproject.toml — Version numbers |
| [`04_finding_assets_reliably.py`](chapter_24/04_finding_assets_reliably.py) | Finding Assets Reliably |
| [`05_standalone_programs_with_pyinstaller.sh`](chapter_24/05_standalone_programs_with_pyinstaller.sh) | Standalone Programs with PyInstaller |
| [`06_games_in_the_browser_with_pygbag.py`](chapter_24/06_games_in_the_browser_with_pygbag.py) | Games in the Browser with pygbag |
| [`07_games_in_the_browser_with_pygbag.sh`](chapter_24/07_games_in_the_browser_with_pygbag.sh) | Games in the Browser with pygbag |
| [`08_find_file_name_case_mismatches.py`](chapter_24/08_find_file_name_case_mismatches.py) | Recipes — Find file name case mismatches |
| [`09_zip_a_release_with_a_checksum.py`](chapter_24/09_zip_a_release_with_a_checksum.py) | Recipes — Zip a release with a checksum |
| [`10_a_custom_window_icon.py`](chapter_24/10_a_custom_window_icon.py) | Recipes — A custom window icon |
| [`11_release.py`](chapter_24/11_release.py) | Build It: A Release Script |
| [`12_build_it_a_release_script.sh`](chapter_24/12_build_it_a_release_script.sh) | Build It: A Release Script |
| [`13_build_it_a_release_script.txt`](chapter_24/13_build_it_a_release_script.txt) | Build It: A Release Script |

### Chapter 25: Open-Source Licenses for Games

| File | Book section |
|---|---|
| [`01_lantern_runs_licensing_decision.txt`](chapter_25/01_lantern_runs_licensing_decision.txt) | Lantern Run's Licensing Decision |
| [`02_spdx_licenses_computers_understand.txt`](chapter_25/02_spdx_licenses_computers_understand.txt) | SPDX: Licenses Computers Understand |
| [`03_check_that_every_asset_has_an_allowed_license.py`](chapter_25/03_check_that_every_asset_has_an_allowed_license.py) | Recipes — Check that every asset has an allowed license |
| [`04_find_files_missing_an_spdx_header.py`](chapter_25/04_find_files_missing_an_spdx_header.py) | Recipes — Find files missing an SPDX header |
| [`05_notices.py`](chapter_25/05_notices.py) | Build It: Third-Party Notices |

### Chapter 26: GitHub and Continuous Integration

| File | Book section |
|---|---|
| [`01_git_for_game_projects.sh`](chapter_26/01_git_for_game_projects.sh) | Git for Game Projects |
| [`02_git_for_game_projects.txt`](chapter_26/02_git_for_game_projects.txt) | Git for Game Projects |
| [`03_publishing_on_github.sh`](chapter_26/03_publishing_on_github.sh) | Publishing on GitHub |
| [`04_a_readme_that_sells_the_game.txt`](chapter_26/04_a_readme_that_sells_the_game.txt) | Publishing on GitHub — A README that sells the game |
| [`05_branches_and_pull_requests.sh`](chapter_26/05_branches_and_pull_requests.sh) | Branches and Pull Requests |
| [`06_tests.yml`](chapter_26/06_tests.yml) | Continuous Integration with GitHub Actions |
| [`07_release.yml`](chapter_26/07_release.yml) | Automatic Releases |
| [`08_automatic_releases.sh`](chapter_26/08_automatic_releases.sh) | Automatic Releases |
| [`09_pyproject.toml`](chapter_26/09_pyproject.toml) | Recipes — Share a module between your games |
| [`10_share_a_module_between_your_games.sh`](chapter_26/10_share_a_module_between_your_games.sh) | Recipes — Share a module between your games |
| [`11_check_workflows_locally_before_pushing.yml`](chapter_26/11_check_workflows_locally_before_pushing.yml) | Recipes — Check workflows locally before pushing |
| [`12_build_it_lantern_run_on_github.txt`](chapter_26/12_build_it_lantern_run_on_github.txt) | Build It: Lantern Run on GitHub |

### Chapter 27: Contributing and Accepting Contributions

| File | Book section |
|---|---|
| [`01_the_contribution_workflow.sh`](chapter_27/01_the_contribution_workflow.sh) | The Contribution Workflow |
| [`02_debug_info.py`](chapter_27/02_debug_info.py) | Writing a Good Bug Report |
| [`03_writing_a_good_bug_report.txt`](chapter_27/03_writing_a_good_bug_report.txt) | Writing a Good Bug Report |
| [`04_writing_a_good_pull_request.txt`](chapter_27/04_writing_a_good_pull_request.txt) | Writing a Good Pull Request |
| [`05_keeping_your_fork_up_to_date.sh`](chapter_27/05_keeping_your_fork_up_to_date.sh) | Keeping Your Fork Up to Date |
| [`06_resolving_merge_conflicts.txt`](chapter_27/06_resolving_merge_conflicts.txt) | Keeping Your Fork Up to Date — Resolving merge conflicts |
| [`07_resolving_merge_conflicts.sh`](chapter_27/07_resolving_merge_conflicts.sh) | Keeping Your Fork Up to Date — Resolving merge conflicts |
| [`08_being_a_welcoming_maintainer.txt`](chapter_27/08_being_a_welcoming_maintainer.txt) | Being a Welcoming Maintainer |
| [`09_preparing_the_project_for_contributors.txt`](chapter_27/09_preparing_the_project_for_contributors.txt) | Preparing the Project for Contributors |
| [`10_bug.yml`](chapter_27/10_bug.yml) | Preparing the Project for Contributors |
| [`11_copy_debug_information_to_the_clipboard.py`](chapter_27/11_copy_debug_information_to_the_clipboard.py) | Recipes — Copy debug information to the clipboard |
| [`12_format_code_automatically.toml`](chapter_27/12_format_code_automatically.toml) | Recipes — Format code automatically |
| [`13_format_code_automatically.sh`](chapter_27/13_format_code_automatically.sh) | Recipes — Format code automatically |
| [`14_thank_contributors_in_the_game.py`](chapter_27/14_thank_contributors_in_the_game.py) | Recipes — Thank contributors in the game |

### Chapter 28: Publishing on itch.io and Joining Game Jams

| File | Book section |
|---|---|
| [`01_automating_uploads_with_butler.sh`](chapter_28/01_automating_uploads_with_butler.sh) | Uploading Your Game — Automating uploads with butler |
| [`02_automating_uploads_with_butler.txt`](chapter_28/02_automating_uploads_with_butler.txt) | Uploading Your Game — Automating uploads with butler |
| [`03_screenshots_and_gifs_from_your_game.py`](chapter_28/03_screenshots_and_gifs_from_your_game.py) | Screenshots and GIFs from Your Game |
| [`04_screenshots_and_gifs_from_your_game.py`](chapter_28/04_screenshots_and_gifs_from_your_game.py) | Screenshots and GIFs from Your Game |
| [`05_a_countdown_to_the_deadline.py`](chapter_28/05_a_countdown_to_the_deadline.py) | Recipes — A countdown to the deadline |
| [`06_show_the_version_on_screen.py`](chapter_28/06_show_the_version_on_screen.py) | Recipes — Show the version on screen |
| [`07_main.py`](chapter_28/07_main.py) | Build It: A Jam Starter Kit |

### Chapter 29: Growing a Community

| File | Book section |
|---|---|
| [`01_level_packs.py`](chapter_29/01_level_packs.py) | Making the Game Moddable — Level packs |
| [`02_making_the_game_translatable.py`](chapter_29/02_making_the_game_translatable.py) | Making the Game Translatable |
| [`03_roadmaps_and_changelogs.txt`](chapter_29/03_roadmaps_and_changelogs.txt) | Roadmaps and Changelogs |
| [`04_roadmaps_and_changelogs.txt`](chapter_29/04_roadmaps_and_changelogs.txt) | Roadmaps and Changelogs |
| [`05_find_untranslated_text.py`](chapter_29/05_find_untranslated_text.py) | Recipes — Find untranslated text |
| [`06_validate_a_level_pack_before_loading.py`](chapter_29/06_validate_a_level_pack_before_loading.py) | Recipes — Validate a level pack before loading |
| [`07_community.py`](chapter_29/07_community.py) | Build It: Community Content for Lantern Run |
| [`08_build_it_community_content_for_lantern_run.py`](chapter_29/08_build_it_community_content_for_lantern_run.py) | Build It: Community Content for Lantern Run |

### Chapter 30: Your Portfolio and Next Steps

| File | Book section |
|---|---|
| [`01_writing_about_your_work.txt`](chapter_30/01_writing_about_your_work.txt) | Writing About Your Work |
| [`02_writing_about_your_work.txt`](chapter_30/02_writing_about_your_work.txt) | Writing About Your Work |
| [`03_project_stats.py`](chapter_30/03_project_stats.py) | Writing About Your Work — Know your numbers |

### Appendix A: Python Refresher

| File | Book section |
|---|---|
| [`01_values_variables_and_types.py`](appendix_a/01_values_variables_and_types.py) | Values, Variables, and Types |
| [`02_values_variables_and_types.py`](appendix_a/02_values_variables_and_types.py) | Values, Variables, and Types |
| [`03_strings_and_f_strings.py`](appendix_a/03_strings_and_f_strings.py) | Strings and f-strings |
| [`04_lists_tuples_dictionaries_and_sets.py`](appendix_a/04_lists_tuples_dictionaries_and_sets.py) | Lists, Tuples, Dictionaries, and Sets |
| [`05_conditions_and_loops.py`](appendix_a/05_conditions_and_loops.py) | Conditions and Loops |
| [`06_comprehensions.py`](appendix_a/06_comprehensions.py) | Comprehensions |
| [`07_functions.py`](appendix_a/07_functions.py) | Functions |
| [`08_classes_and_objects.py`](appendix_a/08_classes_and_objects.py) | Classes and Objects |
| [`09_exceptions.py`](appendix_a/09_exceptions.py) | Exceptions |
| [`10_files_and_paths.py`](appendix_a/10_files_and_paths.py) | Files and Paths |

### Appendix C: Math for Games

| File | Book section |
|---|---|
| [`01_distance_and_direction.py`](appendix_c/01_distance_and_direction.py) | Distance and Direction |
| [`02_angles_and_trigonometry.py`](appendix_c/02_angles_and_trigonometry.py) | Angles and Trigonometry |
| [`03_interpolation_and_easing.py`](appendix_c/03_interpolation_and_easing.py) | Interpolation and Easing |
| [`04_motion_under_constant_acceleration.py`](appendix_c/04_motion_under_constant_acceleration.py) | Motion Under Constant Acceleration |
| [`05_reflection.py`](appendix_c/05_reflection.py) | Reflection |
| [`06_wrapping_and_modulo.py`](appendix_c/06_wrapping_and_modulo.py) | Wrapping and Modulo |
| [`07_randomness_with_control.py`](appendix_c/07_randomness_with_control.py) | Randomness with Control |

### Appendix D: The Asset Script

| File | Book section |
|---|---|
| [`01_run_make_assets.sh`](appendix_d/01_run_make_assets.sh) | The Asset Script |
| [`02_make_assets.py`](appendix_d/02_make_assets.py) | The Asset Script |

### Appendix F: Solutions to Selected Exercises

| File | Book section |
|---|---|
| [`01_chapter_3.py`](appendix_f/01_chapter_3.py) | Chapter 3 |
| [`02_chapter_4.py`](appendix_f/02_chapter_4.py) | Chapter 4 |
| [`03_chapter_4.py`](appendix_f/03_chapter_4.py) | Chapter 4 |
| [`04_chapter_5.py`](appendix_f/04_chapter_5.py) | Chapter 5 |
| [`05_chapter_6.py`](appendix_f/05_chapter_6.py) | Chapter 6 |
| [`06_chapter_7.py`](appendix_f/06_chapter_7.py) | Chapter 7 |
| [`07_chapter_8.py`](appendix_f/07_chapter_8.py) | Chapter 8 |
| [`08_chapter_11.py`](appendix_f/08_chapter_11.py) | Chapter 11 |
| [`09_chapter_13.py`](appendix_f/09_chapter_13.py) | Chapter 13 |
| [`10_chapter_14.py`](appendix_f/10_chapter_14.py) | Chapter 14 |
| [`11_chapter_15.py`](appendix_f/11_chapter_15.py) | Chapter 15 |
| [`12_chapter_15.py`](appendix_f/12_chapter_15.py) | Chapter 15 |
| [`13_chapter_17.py`](appendix_f/13_chapter_17.py) | Chapter 17 |
| [`14_chapter_19.py`](appendix_f/14_chapter_19.py) | Chapter 19 |
| [`15_chapter_20.py`](appendix_f/15_chapter_20.py) | Chapter 20 |
| [`16_chapter_23.py`](appendix_f/16_chapter_23.py) | Chapter 23 |

## License

As stated in the book, the source code listings may be used freely in your own projects, commercial or not, without attribution. The placeholder art and sound effects generated by the asset script are released under CC0.
