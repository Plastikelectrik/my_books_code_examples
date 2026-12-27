# Claude Code and Blood: Coding Fundamentals (code examples)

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

To run one program, use its name:

    blood run projects.life.main

| Folder | What there is |
|---|---|
| `ch01` to `ch22` | The examples of each chapter |
| `garden` | The practice project of Chapter 2 |
| `tutor` | The configuration of the tutor for Claude Code (Chapter 3) |
| `recall` | The final project (Chapter 24) |
| `katas`, `answers`, `extra`, `projects` | The appendices, with solutions |
| `other` | The same ideas in Python and JavaScript |
| `broken` | Programs with an error, on purpose. Chapter 13 repairs them |
| `wrong` | Programs that must not compile, on purpose |

`tutor` hides its settings in `.claude`: copy that folder too. Claude Code is
optional, is a commercial product, and is not open source.

Independent work, not affiliated with Anthropic or Anomaly. MIT license.

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.
