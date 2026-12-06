python -m pytest -v
test_enemies.py::test_slime_starts_patrolling PASSED
test_enemies.py::test_slime_chases_a_nearby_player PASSED
test_enemies.py::test_slime_ignores_a_player_on_another_level PASSED
test_enemies.py::test_slime_gives_up_and_returns_home PASSED
test_level.py::test_spawns_are_in_pixels PASSED
test_level.py::test_level_size_comes_from_text PASSED
test_level.py::test_floor_is_solid PASSED
test_level.py::test_air_is_not_solid PASSED
test_level.py::test_outside_the_level_is_empty PASSED
test_player.py::test_player_lands_on_the_floor PASSED
test_player.py::test_jump_reaches_expected_height PASSED
test_player.py::test_wall_stops_running_player PASSED
test_player.py::test_coyote_time[0-True] PASSED
test_player.py::test_coyote_time[2-True] PASSED
test_player.py::test_coyote_time[4-True] PASSED
test_player.py::test_coyote_time[6-False] PASSED
test_player.py::test_coyote_time[20-False] PASSED
test_storage.py::test_first_run_uses_defaults PASSED
test_storage.py::test_settings_survive_save_and_load PASSED
test_storage.py::test_damaged_file_is_set_aside PASSED
test_storage.py::test_no_temporary_file_is_left_behind PASSED
21 passed in 0.92s
