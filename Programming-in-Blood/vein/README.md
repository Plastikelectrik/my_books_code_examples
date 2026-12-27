# Vein

Finds the thread in a mountain of logs. It groups thousands
of errors into a handful of kinds, and says when they began.

    $ vein app.log
    6013 lines, 255 errors, 13 strange

## Install

It needs Blood 0.0.22. Exactly that one: see "Limits".

    blood build vein.cli.main -o vein.out --release

## Permissions

The heart asks for nothing. The command reads files, and
writes on the screen. It never uses the network.

## Limits

- Blood is pre-alpha, so Vein is too.
- Tested only on Linux, x86-64.
- It understands two formats: its own, and nginx in UTC.

## License

MIT
