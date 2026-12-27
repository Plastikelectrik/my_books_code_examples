# Claude Code and Bun: 10 Open Source DevOps Agents

Code of the book by Oscar Gomez. MIT license.

- `crew/`: the ten agents, their kit, and the server, as they are at
  the end of the book.
- `example_NN.*`: the independent examples, with their number in the book.

## Try it without an account

You need Linux or macOS, Bun 1.5, and Git.

    cd crew
    bun install
    bun test

The tests of the Plan Guard need `tofu`, and those of the Container
Surgeon need `hadolint`. One test speaks with the real Claude Code. It is
skipped unless you ask for it: `REAL_CLAUDE=yes bun test`.

Run the independent examples from this folder:

    bun example_01.ts
    bash example_34.sh

Two of them, 78 and 112, use the real `claude` program, without an account.
Example 106 shows a mistake that was corrected afterwards in
`crew/Dockerfile`, so now it does not find anything.

Claude Code is not included. It is a commercial product of Anthropic with
its own terms. This is an independent project, not affiliated with Anthropic.

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.
