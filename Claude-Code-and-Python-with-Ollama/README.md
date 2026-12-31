# Claude Code and Python with Ollama — Code Examples

Companion code for the book **Claude Code and Python with Ollama: 25 Open Source AI Projects**, by Oscar Gomez.

This folder contains the 25 projects of the book. Each project has its own folder in `code/`, with its program, its sample files, its exam and its tests. The projects use a local model through Ollama, and Python checks every answer before it is saved.

## What you need

- Python 3.13 (the book was checked with it), with a virtual environment
- Ollama, running on your computer, and the model `qwen3.5:2b` (see the book's first chapters)
- The tests need no model: they use a stand-in model

## How to use these files

1. Read the chapter of the book that describes the project first.
2. Create the virtual environment and install the project's requirements from `code/pyproject.toml`.
3. Run the tests: `cd code && python -m pytest -q tests`. They pass without Ollama.
4. Run an exam with a real model: `python -m PROJECT.exam`, for example `python -m isbn_checker.exam`. The exam needs Ollama running. Its marks are compared with the limit written in the exam file.

Some exams do not pass. The book says which ones and why, and the first run of each exam is kept in the book's record. Do not change a limit to make an exam pass.

## Projects

| Chapter | Folder in `code/` | Project |
|---|---|---|
| 4 | `commit_scribe` | Commit Scribe |
| 5 | `inbox_sorter` | Inbox Sorter |
| 6 | `meeting_minutes` | Meeting Minutes |
| 7 | `receipt_reader` | Receipt Reader |
| 8 | `photo_librarian` | Photo Librarian |
| 9 | `data_analyst` | Data Analyst |
| 10, 16 | `study_coach` | Study Coach |
| 11, 17 | `subtitle_translator` | Subtitle Translator |
| 12, 18 | `privacy_redactor` | Privacy Redactor |
| 13 | `log_detective` | Log Detective |
| 23 | `shelf_labeler` | Shelf Labeler (practice project) |
| 25 | `contract_dates` | Contract Dates |
| 26 | `ticket_router` | Ticket Router |
| 27 | `invoice_checker` | Invoice Checker |
| 28 | `resume_matcher` | Résumé Skill Matcher |
| 29 | `glossary_builder` | Glossary Builder |
| 30 | `recipe_scaler` | Recipe Scaler |
| 31 | `changelog_writer` | Changelog Writer |
| 32 | `chapter_marker` | Chapter Marker |
| 33 | `address_checker` | Address Checker |
| 34 | `keyword_tagger` | Keyword Tagger |
| 35 | `price_comparator` | Price Comparator |
| 38 | `meeting_conflicts` | Meeting Conflicts |
| 39 | `isbn_checker` | ISBN Checker |
| 40 | `timezone_converter` | Timezone Converter |
| 41 | `attachment_checker` | Attachment Checker |

The shared code is in `code/kit/`. The sample images in `assets/photo_librarian/` are the ones the Photo Librarian project uses.

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.
