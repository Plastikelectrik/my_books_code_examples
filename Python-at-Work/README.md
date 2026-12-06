# Python at Work — Code Examples

Companion code for the book **Python at Work: The Beginner’s Guide to Writing Professional Code** (Fundamentals, Recipes, and Real-World Projects), by Óscar Gómez Fernández.

This folder contains every code listing from the book (472 files), organised by chapter: the programs, the terminal commands, and the contents of other files such as `pyproject.toml`, `.gitignore`, pre-commit and GitHub Actions configuration. Program output boxes are not included. Each file starts with the listing number inside its chapter, followed by the file name used in the book or the name of the section where the listing appears.

## What you need

- Python 3.10 or later (the book uses Python 3.12)
- A code editor; the book uses Visual Studio Code
- The packages that later chapters install with `pip`, mainly `requests`, `pandas`, `openpyxl`, `pytest`, `ruff` and `mypy`

## How to use these files

1. Read the matching section in the book first: the text explains what each listing does and why.
2. Copy the file into your project folder and run it with `python file.py`, inside the virtual environment you create in the book.
3. Files ending in `.sh` hold the commands to type in the terminal.

Some listings are short snippets or interactive-shell sessions (lines starting with `>>>`), saved as `.txt`. Others show only the lines to add or change in an earlier program; the text next to them in the book says where they go. A few listings contain deliberate errors, because the book uses them to teach you how to read error messages (for example, `chapter_01/04_reading_error_messages.py`).

When a project is split into several modules, copy them into the same folder and **remove the number prefix**, so `14_shipment_model.py` becomes `shipment_model.py`.

| File type | Contents |
|---|---|
| `.py` | Python code |
| `.sh` | Commands to type in the terminal |
| `.txt` | Interactive sessions, project layouts, CSV samples, `.gitignore` and other plain files |
| `.toml` | `pyproject.toml` and tool configuration |
| `.yaml` / `.yml` | pre-commit and GitHub Actions configuration |
| `.json` | Data files |

## Contents

### Chapter 1: Python in the Workplace

| File | Book section |
|---|---|
| [`01_the_interactive_shell_pythons_calculator.txt`](chapter_01/01_the_interactive_shell_pythons_calculator.txt) | The Interactive Shell: Python's Calculator |
| [`02_hello.py`](chapter_01/02_hello.py) | Your First Script |
| [`03_your_first_script.sh`](chapter_01/03_your_first_script.sh) | Your First Script |
| [`04_reading_error_messages.py`](chapter_01/04_reading_error_messages.py) | Reading Error Messages |
| [`05_reading_error_messages.py`](chapter_01/05_reading_error_messages.py) | Reading Error Messages |
| [`06_comments_and_readable_code.py`](chapter_01/06_comments_and_readable_code.py) | Comments and Readable Code |
| [`07_the_zen_of_python.txt`](chapter_01/07_the_zen_of_python.txt) | Comments and Readable Code — The Zen of Python |
| [`08_check_which_python_you_are_running.py`](chapter_01/08_check_which_python_you_are_running.py) | Recipes — Check which Python you are running |
| [`09_pause_a_script_so_a_double_clicked_window_stays.py`](chapter_01/09_pause_a_script_so_a_double_clicked_window_stays.py) | Recipes — Pause a script so a double-clicked window stays open |
| [`10_print_a_neat_banner.py`](chapter_01/10_print_a_neat_banner.py) | Recipes — Print a neat banner |
| [`11_run_python_code_without_creating_a_file.sh`](chapter_01/11_run_python_code_without_creating_a_file.sh) | Recipes — Run Python code without creating a file |
| [`12_morning_check.py`](chapter_01/12_morning_check.py) | On the Job: The Morning Checklist Script |

### Chapter 2: Values, Variables, and Types

| File | Book section |
|---|---|
| [`01_values_and_types.txt`](chapter_02/01_values_and_types.txt) | Values and Types |
| [`02_variables_giving_values_a_name.py`](chapter_02/02_variables_giving_values_a_name.py) | Variables: Giving Values a Name |
| [`03_variables_giving_values_a_name.py`](chapter_02/03_variables_giving_values_a_name.py) | Variables: Giving Values a Name |
| [`04_reassigning_a_variable.py`](chapter_02/04_reassigning_a_variable.py) | Variables: Giving Values a Name — Reassigning a variable |
| [`05_shortcut_operators.py`](chapter_02/05_shortcut_operators.py) | Variables: Giving Values a Name — Shortcut operators |
| [`06_naming_things_well.py`](chapter_02/06_naming_things_well.py) | Naming Things Well |
| [`07_numbers_int_and_float.txt`](chapter_02/07_numbers_int_and_float.txt) | Numbers: int and float |
| [`08_strings_text_values.py`](chapter_02/08_strings_text_values.py) | Strings: Text Values |
| [`09_strings_text_values.py`](chapter_02/09_strings_text_values.py) | Strings: Text Values |
| [`10_booleans_true_and_false.txt`](chapter_02/10_booleans_true_and_false.txt) | Booleans: True and False |
| [`11_converting_between_types.txt`](chapter_02/11_converting_between_types.txt) | Converting Between Types |
| [`12_converting_between_types.txt`](chapter_02/12_converting_between_types.txt) | Converting Between Types |
| [`13_converting_between_types.txt`](chapter_02/13_converting_between_types.txt) | Converting Between Types |
| [`14_getting_input_from_the_user.py`](chapter_02/14_getting_input_from_the_user.py) | Getting Input from the User |
| [`15_getting_input_from_the_user.py`](chapter_02/15_getting_input_from_the_user.py) | Getting Input from the User |
| [`16_constants_and_magic_numbers.py`](chapter_02/16_constants_and_magic_numbers.py) | Constants and Magic Numbers |
| [`17_swap_two_variables.py`](chapter_02/17_swap_two_variables.py) | Recipes — Swap two variables |
| [`18_assign_several_variables_at_once.py`](chapter_02/18_assign_several_variables_at_once.py) | Recipes — Assign several variables at once |
| [`19_check_a_values_type_before_using_it.py`](chapter_02/19_check_a_values_type_before_using_it.py) | Recipes — Check a value's type before using it |
| [`20_write_large_numbers_readably.py`](chapter_02/20_write_large_numbers_readably.py) | Recipes — Write large numbers readably |
| [`21_stock_value.py`](chapter_02/21_stock_value.py) | On the Job: The Stock Value Calculator |

### Chapter 3: Working with Text

| File | Book section |
|---|---|
| [`01_creating_strings.py`](chapter_03/01_creating_strings.py) | Creating Strings |
| [`02_escape_sequences.py`](chapter_03/02_escape_sequences.py) | Creating Strings — Escape sequences |
| [`03_strings_are_sequences.py`](chapter_03/03_strings_are_sequences.py) | Strings Are Sequences |
| [`04_slicing.py`](chapter_03/04_slicing.py) | Strings Are Sequences — Slicing |
| [`05_strings_cannot_be_changed_in_place.py`](chapter_03/05_strings_cannot_be_changed_in_place.py) | Strings Are Sequences — Strings cannot be changed in place |
| [`06_string_methods_for_cleaning_text.py`](chapter_03/06_string_methods_for_cleaning_text.py) | String Methods for Cleaning Text |
| [`07_removing_unwanted_characters.py`](chapter_03/07_removing_unwanted_characters.py) | String Methods for Cleaning Text — Removing unwanted characters |
| [`08_searching_inside_text.py`](chapter_03/08_searching_inside_text.py) | Searching Inside Text |
| [`09_searching_inside_text.py`](chapter_03/09_searching_inside_text.py) | Searching Inside Text |
| [`10_splitting_and_joining.py`](chapter_03/10_splitting_and_joining.py) | Splitting and Joining |
| [`11_formatting_with_f_strings.py`](chapter_03/11_formatting_with_f_strings.py) | Formatting with f-Strings |
| [`12_formatting_with_f_strings.py`](chapter_03/12_formatting_with_f_strings.py) | Formatting with f-Strings |
| [`13_aligning_columns.py`](chapter_03/13_aligning_columns.py) | Formatting with f-Strings — Aligning columns |
| [`14_normalize_a_messy_name.py`](chapter_03/14_normalize_a_messy_name.py) | Recipes — Normalize a messy name |
| [`15_keep_only_the_digits_of_a_phone_number.py`](chapter_03/15_keep_only_the_digits_of_a_phone_number.py) | Recipes — Keep only the digits of a phone number |
| [`16_mask_sensitive_data.py`](chapter_03/16_mask_sensitive_data.py) | Recipes — Mask sensitive data |
| [`17_pad_ids_to_a_fixed_width.py`](chapter_03/17_pad_ids_to_a_fixed_width.py) | Recipes — Pad IDs to a fixed width |
| [`18_build_a_url_friendly_slug.py`](chapter_03/18_build_a_url_friendly_slug.py) | Recipes — Build a URL-friendly slug |
| [`19_clean_contact.py`](chapter_03/19_clean_contact.py) | On the Job: The Contact List Cleaner |

### Chapter 4: Numbers, Math, and Money

| File | Book section |
|---|---|
| [`01_order_of_operations.py`](chapter_04/01_order_of_operations.py) | Arithmetic Operators — Order of operations |
| [`02_floor_division_and_remainder_in_practice.py`](chapter_04/02_floor_division_and_remainder_in_practice.py) | Arithmetic Operators — Floor division and remainder in practice |
| [`03_integers_and_floats.py`](chapter_04/03_integers_and_floats.py) | Integers and Floats |
| [`04_comparing_floats_safely.py`](chapter_04/04_comparing_floats_safely.py) | Integers and Floats — Comparing floats safely |
| [`05_rounding.py`](chapter_04/05_rounding.py) | Rounding |
| [`06_rounding.py`](chapter_04/06_rounding.py) | Rounding |
| [`07_money_with_decimal.py`](chapter_04/07_money_with_decimal.py) | Money with Decimal |
| [`08_rounding_money_properly.py`](chapter_04/08_rounding_money_properly.py) | Money with Decimal — Rounding money properly |
| [`09_the_math_module.py`](chapter_04/09_the_math_module.py) | The math Module |
| [`10_the_statistics_module.py`](chapter_04/10_the_statistics_module.py) | The statistics Module |
| [`11_built_in_helpers_sum_min_max_abs.py`](chapter_04/11_built_in_helpers_sum_min_max_abs.py) | Built-in Helpers: sum, min, max, abs |
| [`12_calculate_a_percentage_change.py`](chapter_04/12_calculate_a_percentage_change.py) | Recipes — Calculate a percentage change |
| [`13_split_a_bill_without_losing_a_cent.py`](chapter_04/13_split_a_bill_without_losing_a_cent.py) | Recipes — Split a bill without losing a cent |
| [`14_add_vat_with_correct_rounding.py`](chapter_04/14_add_vat_with_correct_rounding.py) | Recipes — Add VAT with correct rounding |
| [`15_format_large_numbers_for_executives.py`](chapter_04/15_format_large_numbers_for_executives.py) | Recipes — Format large numbers for executives |
| [`16_invoice.py`](chapter_04/16_invoice.py) | On the Job: The Invoice Calculator |

### Chapter 5: Making Decisions

| File | Book section |
|---|---|
| [`01_comparison_operators.py`](chapter_05/01_comparison_operators.py) | Comparison Operators |
| [`02_the_if_statement.py`](chapter_05/02_the_if_statement.py) | The if Statement |
| [`03_else_and_elif.py`](chapter_05/03_else_and_elif.py) | else and elif |
| [`04_else_and_elif.py`](chapter_05/04_else_and_elif.py) | else and elif |
| [`05_combining_conditions.py`](chapter_05/05_combining_conditions.py) | Combining Conditions |
| [`06_combining_conditions.py`](chapter_05/06_combining_conditions.py) | Combining Conditions |
| [`07_short_circuit_evaluation.py`](chapter_05/07_short_circuit_evaluation.py) | Combining Conditions — Short-circuit evaluation |
| [`08_truthiness.py`](chapter_05/08_truthiness.py) | Truthiness |
| [`09_membership_tests.py`](chapter_05/09_membership_tests.py) | Membership Tests |
| [`10_the_conditional_expression.py`](chapter_05/10_the_conditional_expression.py) | The Conditional Expression |
| [`11_match_choosing_by_pattern.py`](chapter_05/11_match_choosing_by_pattern.py) | match: Choosing by Pattern |
| [`12_nested_decisions_and_guard_clauses.py`](chapter_05/12_nested_decisions_and_guard_clauses.py) | Nested Decisions and Guard Clauses |
| [`13_validate_a_number_typed_by_a_user.py`](chapter_05/13_validate_a_number_typed_by_a_user.py) | Recipes — Validate a number typed by a user |
| [`14_map_a_score_to_a_band.py`](chapter_05/14_map_a_score_to_a_band.py) | Recipes — Map a score to a band |
| [`15_choose_a_default_when_a_value_is_missing.py`](chapter_05/15_choose_a_default_when_a_value_is_missing.py) | Recipes — Choose a default when a value is missing |
| [`16_check_a_value_against_an_allowed_list.py`](chapter_05/16_check_a_value_against_an_allowed_list.py) | Recipes — Check a value against an allowed list |
| [`17_discount_policy.py`](chapter_05/17_discount_policy.py) | On the Job: The Discount Policy Engine |

### Chapter 6: Loops: Let the Computer Repeat

| File | Book section |
|---|---|
| [`01_the_for_loop.py`](chapter_06/01_the_for_loop.py) | The for Loop |
| [`02_looping_over_a_string.py`](chapter_06/02_looping_over_a_string.py) | The for Loop — Looping over a string |
| [`03_repeating_with_range.py`](chapter_06/03_repeating_with_range.py) | Repeating with range() |
| [`04_repeating_with_range.py`](chapter_06/04_repeating_with_range.py) | Repeating with range() |
| [`05_accumulating_results.py`](chapter_06/05_accumulating_results.py) | Accumulating Results |
| [`06_accumulating_results.py`](chapter_06/06_accumulating_results.py) | Accumulating Results |
| [`07_the_while_loop.py`](chapter_06/07_the_while_loop.py) | The while Loop |
| [`08_asking_until_the_answer_is_valid.py`](chapter_06/08_asking_until_the_answer_is_valid.py) | The while Loop — Asking until the answer is valid |
| [`09_break_continue_and_else.py`](chapter_06/09_break_continue_and_else.py) | break, continue, and else |
| [`10_the_loop_else_clause.py`](chapter_06/10_the_loop_else_clause.py) | break, continue, and else — The loop else clause |
| [`11_enumerate_counting_as_you_go.py`](chapter_06/11_enumerate_counting_as_you_go.py) | enumerate(): Counting as You Go |
| [`12_zip_walking_through_lists_side_by_side.py`](chapter_06/12_zip_walking_through_lists_side_by_side.py) | zip(): Walking Through Lists Side by Side |
| [`13_nested_loops.py`](chapter_06/13_nested_loops.py) | Nested Loops |
| [`14_find_the_first_item_that_matches_a_rule.py`](chapter_06/14_find_the_first_item_that_matches_a_rule.py) | Recipes — Find the first item that matches a rule |
| [`15_process_items_in_batches.py`](chapter_06/15_process_items_in_batches.py) | Recipes — Process items in batches |
| [`16_retry_an_operation_a_limited_number_of_times.py`](chapter_06/16_retry_an_operation_a_limited_number_of_times.py) | Recipes — Retry an operation a limited number of times |
| [`17_print_a_progress_counter.py`](chapter_06/17_print_a_progress_counter.py) | Recipes — Print a progress counter |
| [`18_delay_report.py`](chapter_06/18_delay_report.py) | On the Job: The Weekly Delay Report |

### Chapter 7: Lists and Tuples

| File | Book section |
|---|---|
| [`01_creating_lists.py`](chapter_07/01_creating_lists.py) | Creating Lists |
| [`02_indexing_and_slicing.py`](chapter_07/02_indexing_and_slicing.py) | Indexing and Slicing |
| [`03_changing_a_list.py`](chapter_07/03_changing_a_list.py) | Changing a List |
| [`04_adding_items.py`](chapter_07/04_adding_items.py) | Changing a List — Adding items |
| [`05_removing_items.py`](chapter_07/05_removing_items.py) | Changing a List — Removing items |
| [`06_searching_and_counting.py`](chapter_07/06_searching_and_counting.py) | Searching and Counting |
| [`07_sorting.py`](chapter_07/07_sorting.py) | Sorting |
| [`08_sorting_with_a_key.py`](chapter_07/08_sorting_with_a_key.py) | Sorting — Sorting with a key |
| [`09_useful_built_ins_for_lists.py`](chapter_07/09_useful_built_ins_for_lists.py) | Useful Built-ins for Lists |
| [`10_lists_and_shared_references.py`](chapter_07/10_lists_and_shared_references.py) | Lists and Shared References |
| [`11_lists_and_shared_references.py`](chapter_07/11_lists_and_shared_references.py) | Lists and Shared References |
| [`12_lists_of_lists.py`](chapter_07/12_lists_of_lists.py) | Lists of Lists |
| [`13_tuples.py`](chapter_07/13_tuples.py) | Tuples |
| [`14_unpacking.py`](chapter_07/14_unpacking.py) | Unpacking |
| [`15_remove_duplicates_but_keep_the_original_order.py`](chapter_07/15_remove_duplicates_but_keep_the_original_order.py) | Recipes — Remove duplicates but keep the original order |
| [`16_get_the_top_n_items.py`](chapter_07/16_get_the_top_n_items.py) | Recipes — Get the top N items |
| [`17_split_a_list_into_chunks.py`](chapter_07/17_split_a_list_into_chunks.py) | Recipes — Split a list into chunks |
| [`18_flatten_a_list_of_lists.py`](chapter_07/18_flatten_a_list_of_lists.py) | Recipes — Flatten a list of lists |
| [`19_dispatch_queue.py`](chapter_07/19_dispatch_queue.py) | On the Job: The Dispatch Queue |

### Chapter 8: Dictionaries and Sets

| File | Book section |
|---|---|
| [`01_what_a_dictionary_is.py`](chapter_08/01_what_a_dictionary_is.py) | What a Dictionary Is |
| [`02_adding_changing_and_removing.py`](chapter_08/02_adding_changing_and_removing.py) | Adding, Changing, and Removing |
| [`03_reading_safely_with_get.py`](chapter_08/03_reading_safely_with_get.py) | Adding, Changing, and Removing — Reading safely with get() |
| [`04_looping_over_dictionaries.py`](chapter_08/04_looping_over_dictionaries.py) | Looping Over Dictionaries |
| [`05_counting_with_dictionaries.py`](chapter_08/05_counting_with_dictionaries.py) | Counting with Dictionaries |
| [`06_counting_with_dictionaries.py`](chapter_08/06_counting_with_dictionaries.py) | Counting with Dictionaries |
| [`07_grouping_with_dictionaries.py`](chapter_08/07_grouping_with_dictionaries.py) | Grouping with Dictionaries |
| [`08_dictionaries_as_records.py`](chapter_08/08_dictionaries_as_records.py) | Dictionaries as Records |
| [`09_nested_data.py`](chapter_08/09_nested_data.py) | Dictionaries as Records — Nested data |
| [`10_merging_and_updating.py`](chapter_08/10_merging_and_updating.py) | Merging and Updating |
| [`11_sets.py`](chapter_08/11_sets.py) | Sets |
| [`12_comparing_groups.py`](chapter_08/12_comparing_groups.py) | Sets — Comparing groups |
| [`13_replace_a_long_ifelif_chain_with_a_lookup_table.py`](chapter_08/13_replace_a_long_ifelif_chain_with_a_lookup_table.py) | Recipes — Replace a long if/elif chain with a lookup table |
| [`14_invert_a_dictionary.py`](chapter_08/14_invert_a_dictionary.py) | Recipes — Invert a dictionary |
| [`15_find_items_in_one_list_but_not_another.py`](chapter_08/15_find_items_in_one_list_but_not_another.py) | Recipes — Find items in one list but not another |
| [`16_total_values_per_category.py`](chapter_08/16_total_values_per_category.py) | Recipes — Total values per category |
| [`17_price_lookup.py`](chapter_08/17_price_lookup.py) | On the Job: The Price Lookup Service |

### Chapter 9: Functions: Reusable Building Blocks

| File | Book section |
|---|---|
| [`01_defining_and_calling_a_function.py`](chapter_09/01_defining_and_calling_a_function.py) | Defining and Calling a Function |
| [`02_parameters_and_arguments.py`](chapter_09/02_parameters_and_arguments.py) | Parameters and Arguments |
| [`03_returning_results.py`](chapter_09/03_returning_results.py) | Returning Results |
| [`04_returning_several_values.py`](chapter_09/04_returning_several_values.py) | Returning Results — Returning several values |
| [`05_early_return_as_a_guard_clause.py`](chapter_09/05_early_return_as_a_guard_clause.py) | Returning Results — Early return as a guard clause |
| [`06_default_values_and_keyword_arguments.py`](chapter_09/06_default_values_and_keyword_arguments.py) | Default Values and Keyword Arguments |
| [`07_default_values_and_keyword_arguments.py`](chapter_09/07_default_values_and_keyword_arguments.py) | Default Values and Keyword Arguments |
| [`08_flexible_numbers_of_arguments.py`](chapter_09/08_flexible_numbers_of_arguments.py) | Default Values and Keyword Arguments — Flexible numbers of arguments |
| [`09_scope_where_names_live.py`](chapter_09/09_scope_where_names_live.py) | Scope: Where Names Live |
| [`10_scope_where_names_live.py`](chapter_09/10_scope_where_names_live.py) | Scope: Where Names Live |
| [`11_pure_functions.py`](chapter_09/11_pure_functions.py) | Pure Functions |
| [`12_docstrings_and_type_hints.py`](chapter_09/12_docstrings_and_type_hints.py) | Docstrings and Type Hints |
| [`13_lambda_functions.py`](chapter_09/13_lambda_functions.py) | Lambda Functions |
| [`14_functions_calling_functions.py`](chapter_09/14_functions_calling_functions.py) | Functions Calling Functions |
| [`15_validate_arguments_and_fail_clearly.py`](chapter_09/15_validate_arguments_and_fail_clearly.py) | Recipes — Validate arguments and fail clearly |
| [`16_use_a_safe_default_for_a_list_parameter.py`](chapter_09/16_use_a_safe_default_for_a_list_parameter.py) | Recipes — Use a safe default for a list parameter |
| [`17_make_a_configurable_function_with_a_closure.py`](chapter_09/17_make_a_configurable_function_with_a_closure.py) | Recipes — Make a configurable function with a closure |
| [`18_time_how_long_a_function_takes.py`](chapter_09/18_time_how_long_a_function_takes.py) | Recipes — Time how long a function takes |
| [`19_invoice_v2.py`](chapter_09/19_invoice_v2.py) | On the Job: Refactoring the Invoice Script |

### Chapter 10: Errors and Exceptions

| File | Book section |
|---|---|
| [`01_reading_a_traceback.py`](chapter_10/01_reading_a_traceback.py) | Reading a Traceback |
| [`02_handling_exceptions_with_try_and_except.py`](chapter_10/02_handling_exceptions_with_try_and_except.py) | Handling Exceptions with try and except |
| [`03_catch_specific_exceptions.py`](chapter_10/03_catch_specific_exceptions.py) | Handling Exceptions with try and except — Catch specific exceptions |
| [`04_handling_several_exception_types.py`](chapter_10/04_handling_several_exception_types.py) | Handling Exceptions with try and except — Handling several exception types |
| [`05_getting_the_exception_details.py`](chapter_10/05_getting_the_exception_details.py) | Handling Exceptions with try and except — Getting the exception details |
| [`06_else_and_finally.py`](chapter_10/06_else_and_finally.py) | else and finally |
| [`07_raising_exceptions.py`](chapter_10/07_raising_exceptions.py) | Raising Exceptions |
| [`08_re_raising.py`](chapter_10/08_re_raising.py) | Raising Exceptions — Re-raising |
| [`09_custom_exceptions.py`](chapter_10/09_custom_exceptions.py) | Custom Exceptions |
| [`10_eafp_and_lbyl.py`](chapter_10/10_eafp_and_lbyl.py) | EAFP and LBYL |
| [`11_convert_text_to_a_number_or_use_a_default.py`](chapter_10/11_convert_text_to_a_number_or_use_a_default.py) | Recipes — Convert text to a number, or use a default |
| [`12_keep_processing_and_collect_the_errors.py`](chapter_10/12_keep_processing_and_collect_the_errors.py) | Recipes — Keep processing and collect the errors |
| [`13_retry_on_a_temporary_failure.py`](chapter_10/13_retry_on_a_temporary_failure.py) | Recipes — Retry on a temporary failure |
| [`14_add_context_to_an_error.py`](chapter_10/14_add_context_to_an_error.py) | Recipes — Add context to an error |
| [`15_stock_import.py`](chapter_10/15_stock_import.py) | On the Job: The Resilient Stock Import |

### Chapter 11: Modules, Packages, and the Standard Library

| File | Book section |
|---|---|
| [`01_forms_of_import.py`](chapter_11/01_forms_of_import.py) | Forms of import |
| [`02_where_imports_go.py`](chapter_11/02_where_imports_go.py) | Forms of import — Where imports go |
| [`03_money.py`](chapter_11/03_money.py) | Writing Your Own Module |
| [`04_report.py`](chapter_11/04_report.py) | Writing Your Own Module |
| [`05_money.py`](chapter_11/05_money.py) | The __name__ Guard |
| [`06_packages.txt`](chapter_11/06_packages.txt) | Packages |
| [`07_packages.py`](chapter_11/07_packages.py) | Packages |
| [`08_third_party_packages.sh`](chapter_11/08_third_party_packages.sh) | Third-Party Packages |
| [`09_random_and_secrets.py`](chapter_11/09_random_and_secrets.py) | A Tour of the Standard Library — random and secrets |
| [`10_random_and_secrets.py`](chapter_11/10_random_and_secrets.py) | A Tour of the Standard Library — random and secrets |
| [`11_exploring_a_module.txt`](chapter_11/11_exploring_a_module.txt) | A Tour of the Standard Library — Exploring a module |
| [`12_generate_a_secure_temporary_password.py`](chapter_11/12_generate_a_secure_temporary_password.py) | Recipes — Generate a secure temporary password |
| [`13_check_whether_an_optional_package_is_installed.py`](chapter_11/13_check_whether_an_optional_package_is_installed.py) | Recipes — Check whether an optional package is installed |
| [`14_reload_a_module_while_experimenting.py`](chapter_11/14_reload_a_module_while_experimenting.py) | Recipes — Reload a module while experimenting |
| [`15_on_the_job_a_shared_toolkit_for_the_team.txt`](chapter_11/15_on_the_job_a_shared_toolkit_for_the_team.txt) | On the Job: A Shared Toolkit for the Team |
| [`16_text.py`](chapter_11/16_text.py) | On the Job: A Shared Toolkit for the Team |
| [`17___init__.py`](chapter_11/17___init__.py) | On the Job: A Shared Toolkit for the Team |
| [`18_daily_report.py`](chapter_11/18_daily_report.py) | On the Job: A Shared Toolkit for the Team |

### Chapter 12: Files and Folders with pathlib

| File | Book section |
|---|---|
| [`01_paths_with_pathlib.py`](chapter_12/01_paths_with_pathlib.py) | Paths with pathlib |
| [`02_useful_starting_points.py`](chapter_12/02_useful_starting_points.py) | Paths with pathlib — Useful starting points |
| [`03_asking_questions_about_a_path.py`](chapter_12/03_asking_questions_about_a_path.py) | Paths with pathlib — Asking questions about a path |
| [`04_reading_and_writing_text_files.py`](chapter_12/04_reading_and_writing_text_files.py) | Reading and Writing Text Files |
| [`05_opening_files_with_with.py`](chapter_12/05_opening_files_with_with.py) | Reading and Writing Text Files — Opening files with with |
| [`06_listing_and_searching_folders.py`](chapter_12/06_listing_and_searching_folders.py) | Listing and Searching Folders |
| [`07_creating_copying_moving_and_deleting.py`](chapter_12/07_creating_copying_moving_and_deleting.py) | Creating, Copying, Moving, and Deleting |
| [`08_handling_missing_files_and_bad_encodings.py`](chapter_12/08_handling_missing_files_and_bad_encodings.py) | Handling Missing Files and Bad Encodings |
| [`09_temporary_files.py`](chapter_12/09_temporary_files.py) | Temporary Files |
| [`10_find_the_newest_file_in_a_folder.py`](chapter_12/10_find_the_newest_file_in_a_folder.py) | Recipes — Find the newest file in a folder |
| [`11_make_a_safe_unique_file_name.py`](chapter_12/11_make_a_safe_unique_file_name.py) | Recipes — Make a safe, unique file name |
| [`12_add_a_date_stamp_to_a_file_name.py`](chapter_12/12_add_a_date_stamp_to_a_file_name.py) | Recipes — Add a date stamp to a file name |
| [`13_count_files_by_extension.py`](chapter_12/13_count_files_by_extension.py) | Recipes — Count files by extension |
| [`14_organize_inbox.py`](chapter_12/14_organize_inbox.py) | On the Job: The Inbox Organizer |

### Chapter 13: CSV, JSON, and Excel Files

| File | Book section |
|---|---|
| [`01_csv_comma_separated_values.txt`](chapter_13/01_csv_comma_separated_values.txt) | CSV: Comma-Separated Values |
| [`02_csv_comma_separated_values.py`](chapter_13/02_csv_comma_separated_values.py) | CSV: Comma-Separated Values |
| [`03_reading_rows_as_dictionaries.py`](chapter_13/03_reading_rows_as_dictionaries.py) | CSV: Comma-Separated Values — Reading rows as dictionaries |
| [`04_every_value_is_a_string.py`](chapter_13/04_every_value_is_a_string.py) | CSV: Comma-Separated Values — Every value is a string |
| [`05_writing_csv_files.py`](chapter_13/05_writing_csv_files.py) | Writing CSV Files |
| [`06_validating_rows_as_you_read.py`](chapter_13/06_validating_rows_as_you_read.py) | Validating Rows as You Read |
| [`07_json_javascript_object_notation.json`](chapter_13/07_json_javascript_object_notation.json) | JSON: JavaScript Object Notation |
| [`08_reading_and_writing_json.py`](chapter_13/08_reading_and_writing_json.py) | JSON: JavaScript Object Notation — Reading and writing JSON |
| [`09_types_json_cannot_store.py`](chapter_13/09_types_json_cannot_store.py) | JSON: JavaScript Object Notation — Types JSON cannot store |
| [`10_excel_files_with_openpyxl.sh`](chapter_13/10_excel_files_with_openpyxl.sh) | Excel Files with openpyxl |
| [`11_writing_a_workbook.py`](chapter_13/11_writing_a_workbook.py) | Excel Files with openpyxl — Writing a workbook |
| [`12_writing_formulas.py`](chapter_13/12_writing_formulas.py) | Excel Files with openpyxl — Writing formulas |
| [`13_reading_a_workbook.py`](chapter_13/13_reading_a_workbook.py) | Excel Files with openpyxl — Reading a workbook |
| [`14_merge_several_csv_files_into_one.py`](chapter_13/14_merge_several_csv_files_into_one.py) | Recipes — Merge several CSV files into one |
| [`15_convert_a_csv_file_to_json.py`](chapter_13/15_convert_a_csv_file_to_json.py) | Recipes — Convert a CSV file to JSON |
| [`16_load_settings_from_a_json_file_with_defaults.py`](chapter_13/16_load_settings_from_a_json_file_with_defaults.py) | Recipes — Load settings from a JSON file with defaults |
| [`17_depot_workbook.py`](chapter_13/17_depot_workbook.py) | On the Job: From Depot Files to a Finance Workbook |

### Chapter 14: Classes and Objects

| File | Book section |
|---|---|
| [`01_defining_a_class.py`](chapter_14/01_defining_a_class.py) | Defining a Class |
| [`02_methods_behavior_that_belongs_to_the_data.py`](chapter_14/02_methods_behavior_that_belongs_to_the_data.py) | Methods: Behavior That Belongs to the Data |
| [`03_readable_objects_str_and_repr.py`](chapter_14/03_readable_objects_str_and_repr.py) | Readable Objects: __str__ and __repr__ |
| [`04_class_attributes.py`](chapter_14/04_class_attributes.py) | Class Attributes |
| [`05_properties_attributes_with_rules.py`](chapter_14/05_properties_attributes_with_rules.py) | Properties: Attributes with Rules |
| [`06_inheritance.py`](chapter_14/06_inheritance.py) | Inheritance |
| [`07_prefer_composition_when_in_doubt.py`](chapter_14/07_prefer_composition_when_in_doubt.py) | Inheritance — Prefer composition when in doubt |
| [`08_count_how_many_objects_were_created.py`](chapter_14/08_count_how_many_objects_were_created.py) | Recipes — Count how many objects were created |
| [`09_make_objects_comparable_and_sortable.py`](chapter_14/09_make_objects_comparable_and_sortable.py) | Recipes — Make objects comparable and sortable |
| [`10_provide_an_alternative_constructor.py`](chapter_14/10_provide_an_alternative_constructor.py) | Recipes — Provide an alternative constructor |
| [`11_payroll.py`](chapter_14/11_payroll.py) | On the Job: A Payroll Preview |

### Chapter 15: Dataclasses, Enums, and Type Hints

| File | Book section |
|---|---|
| [`01_dataclasses.py`](chapter_15/01_dataclasses.py) | Dataclasses |
| [`02_mutable_defaults_with_field.py`](chapter_15/02_mutable_defaults_with_field.py) | Dataclasses — Mutable defaults with field() |
| [`03_validation_with_post_init.py`](chapter_15/03_validation_with_post_init.py) | Dataclasses — Validation with __post_init__ |
| [`04_immutable_dataclasses.py`](chapter_15/04_immutable_dataclasses.py) | Dataclasses — Immutable dataclasses |
| [`05_enums_a_fixed_set_of_choices.py`](chapter_15/05_enums_a_fixed_set_of_choices.py) | Enums: A Fixed Set of Choices |
| [`06_enums_a_fixed_set_of_choices.py`](chapter_15/06_enums_a_fixed_set_of_choices.py) | Enums: A Fixed Set of Choices |
| [`07_the_basics.py`](chapter_15/07_the_basics.py) | Type Hints — The basics |
| [`08_collections_and_optional_values.py`](chapter_15/08_collections_and_optional_values.py) | Type Hints — Collections and optional values |
| [`09_checking_types_with_mypy.sh`](chapter_15/09_checking_types_with_mypy.sh) | Type Hints — Checking types with mypy |
| [`10_checking_types_with_mypy.py`](chapter_15/10_checking_types_with_mypy.py) | Type Hints — Checking types with mypy |
| [`11_load_csv_rows_into_dataclasses.py`](chapter_15/11_load_csv_rows_into_dataclasses.py) | Recipes — Load CSV rows into dataclasses |
| [`12_save_dataclasses_to_json.py`](chapter_15/12_save_dataclasses_to_json.py) | Recipes — Save dataclasses to JSON |
| [`13_attach_behavior_to_enum_members.py`](chapter_15/13_attach_behavior_to_enum_members.py) | Recipes — Attach behavior to enum members |
| [`14_shipment_model.py`](chapter_15/14_shipment_model.py) | On the Job: A Typed Shipment Model |

### Chapter 16: Comprehensions, Iterators, and Generators

| File | Book section |
|---|---|
| [`01_list_comprehensions.py`](chapter_16/01_list_comprehensions.py) | List Comprehensions |
| [`02_filtering.py`](chapter_16/02_filtering.py) | List Comprehensions — Filtering |
| [`03_filtering.py`](chapter_16/03_filtering.py) | List Comprehensions — Filtering |
| [`04_dictionary_and_set_comprehensions.py`](chapter_16/04_dictionary_and_set_comprehensions.py) | Dictionary and Set Comprehensions |
| [`05_knowing_when_to_stop.py`](chapter_16/05_knowing_when_to_stop.py) | Dictionary and Set Comprehensions — Knowing when to stop |
| [`06_iterables_and_iterators.py`](chapter_16/06_iterables_and_iterators.py) | Iterables and Iterators |
| [`07_generator_expressions.py`](chapter_16/07_generator_expressions.py) | Generator Expressions |
| [`08_generator_functions.py`](chapter_16/08_generator_functions.py) | Generator Functions |
| [`09_pipelines_processing_data_as_a_stream.py`](chapter_16/09_pipelines_processing_data_as_a_stream.py) | Pipelines: Processing Data as a Stream |
| [`10_built_in_helpers_that_work_with_iterables.py`](chapter_16/10_built_in_helpers_that_work_with_iterables.py) | Built-in Helpers That Work with Iterables |
| [`11_the_itertools_module.py`](chapter_16/11_the_itertools_module.py) | The itertools Module |
| [`12_read_a_huge_file_in_chunks_of_lines.py`](chapter_16/12_read_a_huge_file_in_chunks_of_lines.py) | Recipes — Read a huge file in chunks of lines |
| [`13_generate_sequential_document_numbers.py`](chapter_16/13_generate_sequential_document_numbers.py) | Recipes — Generate sequential document numbers |
| [`14_pair_each_item_with_the_next_one.py`](chapter_16/14_pair_each_item_with_the_next_one.py) | Recipes — Pair each item with the next one |
| [`15_log_summary.py`](chapter_16/15_log_summary.py) | On the Job: The Memory-Friendly Log Summary |

### Chapter 17: Dates, Times, and Time Zones

| File | Book section |
|---|---|
| [`01_the_datetime_module.py`](chapter_17/01_the_datetime_module.py) | The datetime Module |
| [`02_date_arithmetic_with_timedelta.py`](chapter_17/02_date_arithmetic_with_timedelta.py) | Date Arithmetic with timedelta |
| [`03_formatting_dates_for_people.py`](chapter_17/03_formatting_dates_for_people.py) | Formatting Dates for People |
| [`04_parsing_dates_from_text.py`](chapter_17/04_parsing_dates_from_text.py) | Parsing Dates from Text |
| [`05_time_zones.py`](chapter_17/05_time_zones.py) | Time Zones |
| [`06_daylight_saving_time.py`](chapter_17/06_daylight_saving_time.py) | Time Zones — Daylight saving time |
| [`07_the_golden_rule.py`](chapter_17/07_the_golden_rule.py) | Time Zones — The golden rule |
| [`08_add_business_days.py`](chapter_17/08_add_business_days.py) | Recipes — Add business days |
| [`09_find_the_last_day_of_a_month.py`](chapter_17/09_find_the_last_day_of_a_month.py) | Recipes — Find the last day of a month |
| [`10_add_calendar_months_safely.py`](chapter_17/10_add_calendar_months_safely.py) | Recipes — Add calendar months safely |
| [`11_group_timestamps_by_iso_week.py`](chapter_17/11_group_timestamps_by_iso_week.py) | Recipes — Group timestamps by ISO week |
| [`12_delivery_times.py`](chapter_17/12_delivery_times.py) | On the Job: The Two-Country Delivery Report |

### Chapter 18: Virtual Environments and Project Structure

| File | Book section |
|---|---|
| [`01_creating_and_activating_an_environment.sh`](chapter_18/01_creating_and_activating_an_environment.sh) | Creating and Activating an Environment |
| [`02_creating_and_activating_an_environment.sh`](chapter_18/02_creating_and_activating_an_environment.sh) | Creating and Activating an Environment |
| [`03_creating_and_activating_an_environment.sh`](chapter_18/03_creating_and_activating_an_environment.sh) | Creating and Activating an Environment |
| [`04_installing_packages_with_pip.sh`](chapter_18/04_installing_packages_with_pip.sh) | Installing Packages with pip |
| [`05_recording_dependencies.sh`](chapter_18/05_recording_dependencies.sh) | Recording Dependencies |
| [`06_recording_dependencies.sh`](chapter_18/06_recording_dependencies.sh) | Recording Dependencies |
| [`07_a_professional_project_layout.txt`](chapter_18/07_a_professional_project_layout.txt) | A Professional Project Layout |
| [`08_pyproject_toml.toml`](chapter_18/08_pyproject_toml.toml) | pyproject.toml |
| [`09_pyproject_toml.sh`](chapter_18/09_pyproject_toml.sh) | pyproject.toml |
| [`10_faster_tooling_uv.sh`](chapter_18/10_faster_tooling_uv.sh) | Faster Tooling: uv |
| [`11_configuration_and_secrets.py`](chapter_18/11_configuration_and_secrets.py) | Configuration and Secrets |
| [`12_check_that_a_script_runs_in_an_environment.py`](chapter_18/12_check_that_a_script_runs_in_an_environment.py) | Recipes — Check that a script runs in an environment |
| [`13_create_a_standard_gitignore_for_python.txt`](chapter_18/13_create_a_standard_gitignore_for_python.txt) | Recipes — Create a standard .gitignore for Python |
| [`14_print_the_versions_of_key_packages.py`](chapter_18/14_print_the_versions_of_key_packages.py) | Recipes — Print the versions of key packages |
| [`15_on_the_job_turning_the_toolkit_into_a_real_project.sh`](chapter_18/15_on_the_job_turning_the_toolkit_into_a_real_project.sh) | On the Job: Turning the Toolkit into a Real Project |
| [`16_cli.py`](chapter_18/16_cli.py) | On the Job: Turning the Toolkit into a Real Project |
| [`17_on_the_job_turning_the_toolkit_into_a_real_project.toml`](chapter_18/17_on_the_job_turning_the_toolkit_into_a_real_project.toml) | On the Job: Turning the Toolkit into a Real Project |
| [`18_on_the_job_turning_the_toolkit_into_a_real_project.sh`](chapter_18/18_on_the_job_turning_the_toolkit_into_a_real_project.sh) | On the Job: Turning the Toolkit into a Real Project |
| [`19_on_the_job_turning_the_toolkit_into_a_real_project.txt`](chapter_18/19_on_the_job_turning_the_toolkit_into_a_real_project.txt) | On the Job: Turning the Toolkit into a Real Project |

### Chapter 19: Clean Code: Style, Linting, and Formatting

| File | Book section |
|---|---|
| [`01_comments_and_docstrings.py`](chapter_19/01_comments_and_docstrings.py) | Comments and Docstrings |
| [`02_automatic_formatting.sh`](chapter_19/02_automatic_formatting.sh) | Automatic Formatting |
| [`03_automatic_formatting.py`](chapter_19/03_automatic_formatting.py) | Automatic Formatting |
| [`04_automatic_formatting.py`](chapter_19/04_automatic_formatting.py) | Automatic Formatting |
| [`05_report.py`](chapter_19/05_report.py) | Linting: Finding Problems Before Running |
| [`06_linting_finding_problems_before_running.sh`](chapter_19/06_linting_finding_problems_before_running.sh) | Linting: Finding Problems Before Running |
| [`07_choosing_rules.toml`](chapter_19/07_choosing_rules.toml) | Linting: Finding Problems Before Running — Choosing rules |
| [`08_.pre-commit-config.yaml`](chapter_19/08_.pre-commit-config.yaml) | Editor Integration and Pre-commit Hooks |
| [`09_format_and_lint_a_whole_project_in_one_command.sh`](chapter_19/09_format_and_lint_a_whole_project_in_one_command.sh) | Recipes — Format and lint a whole project in one command |
| [`10_replace_a_boolean_flag_with_two_functions.py`](chapter_19/10_replace_a_boolean_flag_with_two_functions.py) | Recipes — Replace a Boolean flag with two functions |
| [`11_group_many_parameters_into_a_dataclass.py`](chapter_19/11_group_many_parameters_into_a_dataclass.py) | Recipes — Group many parameters into a dataclass |
| [`12_on_the_job_cleaning_up_a_legacy_script.py`](chapter_19/12_on_the_job_cleaning_up_a_legacy_script.py) | On the Job: Cleaning Up a Legacy Script |
| [`13_on_the_job_cleaning_up_a_legacy_script.py`](chapter_19/13_on_the_job_cleaning_up_a_legacy_script.py) | On the Job: Cleaning Up a Legacy Script |

### Chapter 20: Testing with pytest

| File | Book section |
|---|---|
| [`01_pytest_basics.sh`](chapter_20/01_pytest_basics.sh) | pytest Basics |
| [`02_pricing.py`](chapter_20/02_pricing.py) | pytest Basics |
| [`03_test_pricing.py`](chapter_20/03_test_pricing.py) | pytest Basics |
| [`04_pytest_basics.sh`](chapter_20/04_pytest_basics.sh) | pytest Basics |
| [`05_arrange_act_assert.py`](chapter_20/05_arrange_act_assert.py) | Arrange, Act, Assert |
| [`06_testing_exceptions.py`](chapter_20/06_testing_exceptions.py) | Testing Exceptions |
| [`07_testing_floating_point_results.py`](chapter_20/07_testing_floating_point_results.py) | Testing Floating-Point Results |
| [`08_parametrized_tests.py`](chapter_20/08_parametrized_tests.py) | Parametrized Tests |
| [`09_fixtures_reusable_test_setup.py`](chapter_20/09_fixtures_reusable_test_setup.py) | Fixtures: Reusable Test Setup |
| [`10_testing_code_that_uses_files.py`](chapter_20/10_testing_code_that_uses_files.py) | Fixtures: Reusable Test Setup — Testing code that uses files |
| [`11_measuring_coverage.sh`](chapter_20/11_measuring_coverage.sh) | What to Test, and How Much — Measuring coverage |
| [`12_test_code_that_depends_on_todays_date.py`](chapter_20/12_test_code_that_depends_on_todays_date.py) | Recipes — Test code that depends on today's date |
| [`13_replace_a_slow_or_external_call_in_a_test.py`](chapter_20/13_replace_a_slow_or_external_call_in_a_test.py) | Recipes — Replace a slow or external call in a test |
| [`14_run_only_some_tests.sh`](chapter_20/14_run_only_some_tests.sh) | Recipes — Run only some tests |
| [`15_test_invoices.py`](chapter_20/15_test_invoices.py) | On the Job: A Safety Net for the Invoice Module |
| [`16_on_the_job_a_safety_net_for_the_invoice_module.sh`](chapter_20/16_on_the_job_a_safety_net_for_the_invoice_module.sh) | On the Job: A Safety Net for the Invoice Module |

### Chapter 21: Debugging and Logging

| File | Book section |
|---|---|
| [`01_print_debugging_done_well.py`](chapter_21/01_print_debugging_done_well.py) | Print Debugging, Done Well |
| [`02_assertions_as_tripwires.py`](chapter_21/02_assertions_as_tripwires.py) | Print Debugging, Done Well — Assertions as tripwires |
| [`03_breakpoint_in_the_terminal.py`](chapter_21/03_breakpoint_in_the_terminal.py) | Using a Debugger — breakpoint() in the terminal |
| [`04_why_logging.py`](chapter_21/04_why_logging.py) | Why Logging? |
| [`05_stock_import.py`](chapter_21/05_stock_import.py) | Loggers in Real Programs |
| [`06_logging_to_a_file.py`](chapter_21/06_logging_to_a_file.py) | Loggers in Real Programs — Logging to a file |
| [`07_logging_exceptions.py`](chapter_21/07_logging_exceptions.py) | Logging Exceptions |
| [`08_time_a_block_of_code_and_log_the_duration.py`](chapter_21/08_time_a_block_of_code_and_log_the_duration.py) | Recipes — Time a block of code and log the duration |
| [`09_add_the_run_id_to_every_log_line.py`](chapter_21/09_add_the_run_id_to_every_log_line.py) | Recipes — Add the run ID to every log line |
| [`10_turn_on_debug_logging_with_an_environment_variable.py`](chapter_21/10_turn_on_debug_logging_with_an_environment_variable.py) | Recipes — Turn on debug logging with an environment variable |
| [`11_stock_import_logged.py`](chapter_21/11_stock_import_logged.py) | On the Job: An Import That Explains Itself |

### Chapter 22: Git and GitHub for Python Developers

| File | Book section |
|---|---|
| [`01_what_git_does.sh`](chapter_22/01_what_git_does.sh) | What Git Does |
| [`02_your_first_repository.sh`](chapter_22/02_your_first_repository.sh) | Your First Repository |
| [`03_the_everyday_cycle.sh`](chapter_22/03_the_everyday_cycle.sh) | Your First Repository — The everyday cycle |
| [`04_writing_good_commit_messages.txt`](chapter_22/04_writing_good_commit_messages.txt) | Your First Repository — Writing good commit messages |
| [`05_looking_at_history.sh`](chapter_22/05_looking_at_history.sh) | Looking at History |
| [`06_branches.sh`](chapter_22/06_branches.sh) | Branches |
| [`07_merge_conflicts.txt`](chapter_22/07_merge_conflicts.txt) | Branches — Merge conflicts |
| [`08_sharing_on_github.sh`](chapter_22/08_sharing_on_github.sh) | Sharing on GitHub |
| [`09_tests.yml`](chapter_22/09_tests.yml) | Automated Checks with GitHub Actions |
| [`10_stash_unfinished_work_to_switch_tasks.sh`](chapter_22/10_stash_unfinished_work_to_switch_tasks.sh) | Recipes — Stash unfinished work to switch tasks |
| [`11_find_which_commit_introduced_a_bug.sh`](chapter_22/11_find_which_commit_introduced_a_bug.sh) | Recipes — Find which commit introduced a bug |
| [`12_tag_a_release.sh`](chapter_22/12_tag_a_release.sh) | Recipes — Tag a release |
| [`13_on_the_job_your_first_pull_request.sh`](chapter_22/13_on_the_job_your_first_pull_request.sh) | On the Job: Your First Pull Request |
| [`14_on_the_job_your_first_pull_request.txt`](chapter_22/14_on_the_job_your_first_pull_request.txt) | On the Job: Your First Pull Request |

### Chapter 23: Automating Office Tasks

| File | Book section |
|---|---|
| [`01_batch_renaming_files.py`](chapter_23/01_batch_renaming_files.py) | Batch Renaming Files |
| [`02_archiving_with_zipfile.py`](chapter_23/02_archiving_with_zipfile.py) | Archiving with zipfile |
| [`03_building_reports.py`](chapter_23/03_building_reports.py) | Building Reports |
| [`04_sending_email.py`](chapter_23/04_sending_email.py) | Sending Email |
| [`05_sending_email.py`](chapter_23/05_sending_email.py) | Sending Email |
| [`06_html_email.py`](chapter_23/06_html_email.py) | Sending Email — HTML email |
| [`07_refuse_to_run_on_incomplete_input.py`](chapter_23/07_refuse_to_run_on_incomplete_input.py) | Recipes — Refuse to run on incomplete input |
| [`08_fill_an_excel_template.py`](chapter_23/08_fill_an_excel_template.py) | Recipes — Fill an Excel template |
| [`09_read_the_newest_attachment_from_a_folder_synced.py`](chapter_23/09_read_the_newest_attachment_from_a_folder_synced.py) | Recipes — Read the newest attachment from a folder synced with email |
| [`10_monday_report.py`](chapter_23/10_monday_report.py) | On the Job: The Boring Monday |

### Chapter 24: Talking to Web APIs

| File | Book section |
|---|---|
| [`01_the_requests_library.sh`](chapter_24/01_the_requests_library.sh) | The requests Library |
| [`02_the_requests_library.py`](chapter_24/02_the_requests_library.py) | The requests Library |
| [`03_query_parameters_headers_and_json_bodies.py`](chapter_24/03_query_parameters_headers_and_json_bodies.py) | Query Parameters, Headers, and JSON Bodies |
| [`04_query_parameters_headers_and_json_bodies.py`](chapter_24/04_query_parameters_headers_and_json_bodies.py) | Query Parameters, Headers, and JSON Bodies |
| [`05_authentication.py`](chapter_24/05_authentication.py) | Authentication |
| [`06_handling_errors.py`](chapter_24/06_handling_errors.py) | Handling Errors |
| [`07_retries_with_backoff.py`](chapter_24/07_retries_with_backoff.py) | Handling Errors — Retries with backoff |
| [`08_pagination.py`](chapter_24/08_pagination.py) | Pagination |
| [`09_working_with_response_data.py`](chapter_24/09_working_with_response_data.py) | Working with Response Data |
| [`10_download_a_file_in_chunks.py`](chapter_24/10_download_a_file_in_chunks.py) | Recipes — Download a file in chunks |
| [`11_cache_responses_during_development.py`](chapter_24/11_cache_responses_during_development.py) | Recipes — Cache responses during development |
| [`12_convert_api_timestamps_to_local_time.py`](chapter_24/12_convert_api_timestamps_to_local_time.py) | Recipes — Convert API timestamps to local time |
| [`13_tracking.py`](chapter_24/13_tracking.py) | On the Job: The Tracking Lookup Tool |
| [`14_on_the_job_the_tracking_lookup_tool.py`](chapter_24/14_on_the_job_the_tracking_lookup_tool.py) | On the Job: The Tracking Lookup Tool |

### Chapter 25: Data Analysis with pandas

| File | Book section |
|---|---|
| [`01_getting_started.sh`](chapter_25/01_getting_started.sh) | Getting Started |
| [`02_dataframes_and_series.py`](chapter_25/02_dataframes_and_series.py) | DataFrames and Series |
| [`03_dataframes_and_series.py`](chapter_25/03_dataframes_and_series.py) | DataFrames and Series |
| [`04_loading_and_inspecting_data.py`](chapter_25/04_loading_and_inspecting_data.py) | Loading and Inspecting Data |
| [`05_loading_and_inspecting_data.py`](chapter_25/05_loading_and_inspecting_data.py) | Loading and Inspecting Data |
| [`06_loading_and_inspecting_data.py`](chapter_25/06_loading_and_inspecting_data.py) | Loading and Inspecting Data |
| [`07_cleaning_data.py`](chapter_25/07_cleaning_data.py) | Cleaning Data |
| [`08_cleaning_data.py`](chapter_25/08_cleaning_data.py) | Cleaning Data |
| [`09_selecting_and_filtering.py`](chapter_25/09_selecting_and_filtering.py) | Selecting and Filtering |
| [`10_selecting_and_filtering.py`](chapter_25/10_selecting_and_filtering.py) | Selecting and Filtering |
| [`11_calculated_columns.py`](chapter_25/11_calculated_columns.py) | Calculated Columns |
| [`12_sorting.py`](chapter_25/12_sorting.py) | Sorting |
| [`13_grouping_and_aggregating.py`](chapter_25/13_grouping_and_aggregating.py) | Grouping and Aggregating |
| [`14_grouping_and_aggregating.py`](chapter_25/14_grouping_and_aggregating.py) | Grouping and Aggregating |
| [`15_pivot_tables.py`](chapter_25/15_pivot_tables.py) | Grouping and Aggregating — Pivot tables |
| [`16_combining_tables.py`](chapter_25/16_combining_tables.py) | Combining Tables |
| [`17_exporting_results.py`](chapter_25/17_exporting_results.py) | Exporting Results |
| [`18_find_the_top_n_per_group.py`](chapter_25/18_find_the_top_n_per_group.py) | Recipes — Find the top N per group |
| [`19_share_of_total.py`](chapter_25/19_share_of_total.py) | Recipes — Share of total |
| [`20_flag_unusual_values.py`](chapter_25/20_flag_unusual_values.py) | Recipes — Flag unusual values |
| [`21_board_pack.py`](chapter_25/21_board_pack.py) | On the Job: The Board Pack |

### Chapter 26: Databases with SQLite

| File | Book section |
|---|---|
| [`01_connecting_and_creating_tables.py`](chapter_26/01_connecting_and_creating_tables.py) | Connecting and Creating Tables |
| [`02_inserting_data_with_parameters.py`](chapter_26/02_inserting_data_with_parameters.py) | Inserting Data with Parameters |
| [`03_querying_data.py`](chapter_26/03_querying_data.py) | Querying Data |
| [`04_querying_data.py`](chapter_26/04_querying_data.py) | Querying Data |
| [`05_updating_and_deleting.py`](chapter_26/05_updating_and_deleting.py) | Updating and Deleting |
| [`06_joining_tables.py`](chapter_26/06_joining_tables.py) | Joining Tables |
| [`07_transactions.py`](chapter_26/07_transactions.py) | Transactions |
| [`08_sqlite_and_pandas.py`](chapter_26/08_sqlite_and_pandas.py) | SQLite and pandas |
| [`09_insert_or_update_in_one_statement.py`](chapter_26/09_insert_or_update_in_one_statement.py) | Recipes — Insert or update in one statement |
| [`10_back_up_a_live_database.py`](chapter_26/10_back_up_a_live_database.py) | Recipes — Back up a live database |
| [`11_add_an_index_to_speed_up_searches.py`](chapter_26/11_add_an_index_to_speed_up_searches.py) | Recipes — Add an index to speed up searches |
| [`12_shipments_db.py`](chapter_26/12_shipments_db.py) | On the Job: The Shipment Database |

### Chapter 27: Building Command-Line Tools

| File | Book section |
|---|---|
| [`01_arguments_and_sys_argv.py`](chapter_27/01_arguments_and_sys_argv.py) | Arguments and sys.argv |
| [`02_argparse_basics.py`](chapter_27/02_argparse_basics.py) | argparse Basics |
| [`03_types_choices_and_validation.py`](chapter_27/03_types_choices_and_validation.py) | Types, Choices, and Validation |
| [`04_types_choices_and_validation.py`](chapter_27/04_types_choices_and_validation.py) | Types, Choices, and Validation |
| [`05_sub_commands.py`](chapter_27/05_sub_commands.py) | Sub-commands |
| [`06_output_errors_and_exit_codes.py`](chapter_27/06_output_errors_and_exit_codes.py) | Output, Errors, and Exit Codes |
| [`07_read_from_a_file_or_standard_input.py`](chapter_27/07_read_from_a_file_or_standard_input.py) | Recipes — Read from a file or standard input |
| [`08_ask_for_confirmation_before_a_dangerous_action.py`](chapter_27/08_ask_for_confirmation_before_a_dangerous_action.py) | Recipes — Ask for confirmation before a dangerous action |
| [`09_set_the_log_level_from_v_flags.py`](chapter_27/09_set_the_log_level_from_v_flags.py) | Recipes — Set the log level from -v flags |
| [`10_cli.py`](chapter_27/10_cli.py) | On the Job: The bl Command |
| [`11_on_the_job_the_bl_command.sh`](chapter_27/11_on_the_job_the_bl_command.sh) | On the Job: The bl Command |

### Chapter 28: Your First Web API with FastAPI

| File | Book section |
|---|---|
| [`01_from_calling_apis_to_building_one.sh`](chapter_28/01_from_calling_apis_to_building_one.sh) | From Calling APIs to Building One |
| [`02_main.py`](chapter_28/02_main.py) | A First Endpoint |
| [`03_a_first_endpoint.sh`](chapter_28/03_a_first_endpoint.sh) | A First Endpoint |
| [`04_path_and_query_parameters.py`](chapter_28/04_path_and_query_parameters.py) | Path and Query Parameters |
| [`05_request_bodies_with_pydantic.py`](chapter_28/05_request_bodies_with_pydantic.py) | Request Bodies with Pydantic |
| [`06_request_bodies_with_pydantic.py`](chapter_28/06_request_bodies_with_pydantic.py) | Request Bodies with Pydantic |
| [`07_errors_with_httpexception.py`](chapter_28/07_errors_with_httpexception.py) | Errors with HTTPException |
| [`08_testing_the_api.py`](chapter_28/08_testing_the_api.py) | Testing the API |
| [`09_storing_data_in_sqlite.py`](chapter_28/09_storing_data_in_sqlite.py) | Storing Data in SQLite |
| [`10_update_part_of_a_resource_with_patch.py`](chapter_28/10_update_part_of_a_resource_with_patch.py) | Recipes — Update part of a resource with PATCH |
| [`11_require_an_api_key.py`](chapter_28/11_require_an_api_key.py) | Recipes — Require an API key |
| [`12_return_a_csv_download.py`](chapter_28/12_return_a_csv_download.py) | Recipes — Return a CSV download |
| [`13_tickets_api.py`](chapter_28/13_tickets_api.py) | On the Job: The Damaged-Goods Ticket API |
| [`14_test_tickets_api.py`](chapter_28/14_test_tickets_api.py) | On the Job: The Damaged-Goods Ticket API |

### Chapter 29: Scheduling, Configuration, and Shipping Scripts

| File | Book section |
|---|---|
| [`01_toml_configuration_files.py`](chapter_29/01_toml_configuration_files.py) | Configuration Outside the Code — TOML configuration files |
| [`02_a_typed_settings_object.py`](chapter_29/02_a_typed_settings_object.py) | Configuration Outside the Code — A typed settings object |
| [`03_cron_on_linux_and_macos.txt`](chapter_29/03_cron_on_linux_and_macos.txt) | Scheduling Jobs — cron on Linux and macOS |
| [`04_running_other_programs_with_subprocess.py`](chapter_29/04_running_other_programs_with_subprocess.py) | Running Other Programs with subprocess |
| [`05_locking.py`](chapter_29/05_locking.py) | Making Jobs Robust — Locking |
| [`06_alerting_on_failure.py`](chapter_29/06_alerting_on_failure.py) | Making Jobs Robust — Alerting on failure |
| [`07_pipx_for_command_line_tools.sh`](chapter_29/07_pipx_for_command_line_tools.sh) | Sharing and Deploying Tools — pipx for command-line tools |
| [`08_containers.txt`](chapter_29/08_containers.txt) | Sharing and Deploying Tools — Containers |
| [`09_write_a_file_atomically.py`](chapter_29/09_write_a_file_atomically.py) | Recipes — Write a file atomically |
| [`10_remember_what_has_been_processed.py`](chapter_29/10_remember_what_has_been_processed.py) | Recipes — Remember what has been processed |
| [`11_read_a_env_file_without_extra_packages.py`](chapter_29/11_read_a_env_file_without_extra_packages.py) | Recipes — Read a .env file without extra packages |

### Chapter 30: From Learner to Professional

| File | Book section |
|---|---|
| [`01_a_readme_that_sells_your_work.txt`](chapter_30/01_a_readme_that_sells_your_work.txt) | Building a Portfolio — A README that sells your work |
| [`02_live_coding.py`](chapter_30/02_live_coding.py) | Technical Interviews — Live coding |
| [`03_answer_the_classic_count_the_words_exercise.py`](chapter_30/03_answer_the_classic_count_the_words_exercise.py) | Recipes — Answer the classic "count the words" exercise |
| [`04_check_for_duplicates_efficiently.py`](chapter_30/04_check_for_duplicates_efficiently.py) | Recipes — Check for duplicates efficiently |
| [`05_keep_a_learning_log.py`](chapter_30/05_keep_a_learning_log.py) | Recipes — Keep a learning log |
| [`06_on_the_job_interviewing_your_successor.txt`](chapter_30/06_on_the_job_interviewing_your_successor.txt) | On the Job: Interviewing Your Successor |

### Appendix A: Python Quick Reference

| File | Book section |
|---|---|
| [`01_values_and_variables.py`](appendix_a/01_values_and_variables.py) | Values and Variables |
| [`02_strings.py`](appendix_a/02_strings.py) | Strings |
| [`03_collections.py`](appendix_a/03_collections.py) | Collections |
| [`04_control_flow.py`](appendix_a/04_control_flow.py) | Control Flow |
| [`05_comprehensions_and_generators.py`](appendix_a/05_comprehensions_and_generators.py) | Comprehensions and Generators |
| [`06_functions.py`](appendix_a/06_functions.py) | Functions |
| [`07_exceptions.py`](appendix_a/07_exceptions.py) | Exceptions |
| [`08_classes_and_dataclasses.py`](appendix_a/08_classes_and_dataclasses.py) | Classes and Dataclasses |
| [`09_files_and_data.py`](appendix_a/09_files_and_data.py) | Files and Data |
| [`10_dates_and_money.py`](appendix_a/10_dates_and_money.py) | Dates and Money |

### Appendix D: Solutions to Selected Exercises

| File | Book section |
|---|---|
| [`01_chapter_2_exercise_2.py`](appendix_d/01_chapter_2_exercise_2.py) |  — Chapter 2, Exercise 2 |
| [`02_chapter_3_exercise_1.py`](appendix_d/02_chapter_3_exercise_1.py) |  — Chapter 3, Exercise 1 |
| [`03_chapter_4_exercise_2.py`](appendix_d/03_chapter_4_exercise_2.py) |  — Chapter 4, Exercise 2 |
| [`04_chapter_5_exercise_3.py`](appendix_d/04_chapter_5_exercise_3.py) |  — Chapter 5, Exercise 3 |
| [`05_chapter_6_exercise_3.py`](appendix_d/05_chapter_6_exercise_3.py) |  — Chapter 6, Exercise 3 |
| [`06_chapter_7_exercise_3.py`](appendix_d/06_chapter_7_exercise_3.py) |  — Chapter 7, Exercise 3 |
| [`07_chapter_8_exercise_2.py`](appendix_d/07_chapter_8_exercise_2.py) |  — Chapter 8, Exercise 2 |
| [`08_chapter_9_exercise_6.py`](appendix_d/08_chapter_9_exercise_6.py) |  — Chapter 9, Exercise 6 |
| [`09_chapter_10_exercise_4.py`](appendix_d/09_chapter_10_exercise_4.py) |  — Chapter 10, Exercise 4 |
| [`10_chapter_12_exercise_4.py`](appendix_d/10_chapter_12_exercise_4.py) |  — Chapter 12, Exercise 4 |
| [`11_chapter_14_exercise_3.py`](appendix_d/11_chapter_14_exercise_3.py) |  — Chapter 14, Exercise 3 |
| [`12_chapter_16_exercise_4.py`](appendix_d/12_chapter_16_exercise_4.py) |  — Chapter 16, Exercise 4 |
| [`13_chapter_17_exercise_4.py`](appendix_d/13_chapter_17_exercise_4.py) |  — Chapter 17, Exercise 4 |
| [`14_chapter_20_exercise_2.py`](appendix_d/14_chapter_20_exercise_2.py) |  — Chapter 20, Exercise 2 |
| [`15_chapter_25_exercise_4.py`](appendix_d/15_chapter_25_exercise_4.py) |  — Chapter 25, Exercise 4 |
| [`16_chapter_26_exercise_5.py`](appendix_d/16_chapter_26_exercise_5.py) |  — Chapter 26, Exercise 5 |

## Disclaimer

These examples are provided for readers of the book. Brightline Logistics and all the data in the examples are fictional.
