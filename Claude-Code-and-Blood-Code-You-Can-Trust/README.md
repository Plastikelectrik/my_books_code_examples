# Claude Code and Blood: Code You Can Trust (code examples)

The code of the book, by Oscar Gomez. Each example of the book shows the
path of its file.

Everything here is for **Blood 0.0.22** (pre-alpha), and was tested on
Linux x86-64. The workspace pins that version.

    curl -fsSL -o install.sh \
      https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh
    less install.sh
    sh install.sh --version 0.0.22

    blood check
    blood test

| Folder | What there is |
|---|---|
| `first`, `ch01` to `ch17` | The examples of each chapter |
| `specs` | The specifications |
| `house` | `CLAUDE.md`, `.claude/settings.json`, and the workflow |
| `guard` | The guard and the black box (Chapter 15) |
| `saboteur` | The program that makes mistakes on purpose (Chapter 13) |
| `lens` | The lens for reviewing changes (Chapter 16) |
| `seats` | The project of Chapters 18 to 20 |
| `scripts` | The seal, the list of doors, the hook of the end, and others |
| `answers`, `extra`, `other` | The appendices |
| `broken` | Tests that fail **on purpose** |
| `wrong` | Programs that must not compile, on purpose |

To use the fences in a project of yours, copy the content of `house` (it has
hidden folders) and `scripts`, and build the guard:

    blood build guard.tool.main -o bin/guard
    chmod +x scripts/done.sh

The hooks were tested with invented messages, and not in a real session of
Claude Code. Try them in yours before trusting them.

`other` needs `pip install hypothesis` and `npm install fast-check`.

Independent work, not affiliated with Anthropic or Anomaly. MIT license.

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.
