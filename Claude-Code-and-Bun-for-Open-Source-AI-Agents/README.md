# Claude Code and Bun for Open Source AI Agents

Code of the book by Oscar Gomez. MIT license.

- `caretaker/`: the complete project, as it is at the end of the book.
- `example_NN.*`: the independent examples, with the number that they have in the book.

## Requirements

- Linux (or a Linux virtual machine), Bun 1.5, and Git.
- `bubblewrap`, for the sandbox: `sudo apt install bubblewrap`.
- Examples 95 and 156 also use the command `claude`. They do not need a session.

## Start

    bun install
    bun example_01.ts
    cd caretaker && bun install && bun run demo
    bun run check

No example needs a model or a key: they use simulated models. To use a real one, look at `caretaker/.env.example`.

Example 121 reads what example 119 writes: execute them in that order.

This is an independent project. It is not affiliated with, sponsored, or endorsed by Anthropic. Claude Code is a commercial product, and is not open source.

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.
