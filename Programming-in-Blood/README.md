# Programming in Blood: code examples

The code of the book *Programming in Blood*, by Oscar Gomez.
Each example of the book shows the path of its file.

Everything here is for **Blood 0.0.22** (pre-alpha), and was tested on
Linux x86-64. The workspace pins that version.

    curl -fsSL -o install.sh \
      https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh
    less install.sh
    sh install.sh --version 0.0.22

    blood check
    blood test

To run one program, use its name:

    blood run ch13.river.main

Two tests in `broken/` fail **on purpose**: the book explains why. The files
in `wrong/` must not compile, and that is their purpose too.

| Folder | What there is |
|---|---|
| `ch01` to `ch16` | The examples of each chapter |
| `money` | The package of Chapter 10 |
| `solo` | Installing a package from outside (Chapter 10) |
| `duel` | The same program in Rust (Chapter 15) |
| `vein` | The project of Chapters 17 to 21 |
| `cook`, `answers`, `port`, `store` | The appendices |
| `scripts` | Small helpers |

Some examples need `clang` and zlib (Chapter 21), `lld` with the
WebAssembly target (Chapter 20), Node, or Python.

Independent work, not affiliated with Anomaly. MIT license.

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.
