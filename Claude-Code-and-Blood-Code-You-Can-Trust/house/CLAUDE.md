# Rules of the house

Blood 0.0.22. Run `blood guide` before guessing syntax.

## Who decides
- `specs/` and every file that ends in `_agreed_tests.blood`
  belong to a person. Never edit them.
- If a rule is missing or two rules clash, stop and ask.
  Do not fill the gap with something reasonable.

## Before you say that it is finished
- Run `blood check`, `blood lint`, and `blood test`.
- Paste the last lines of the real output.
- List what you have not tested.

## Things that need a yes from a person
- A new dependency, or more `caps` for one that exists.
- A new service in the `needs` of a public function.
- Deleting or skipping a test.

## Style of this project
- Money in whole cents, and its type says so.
- No `catch { _ => ... }` that returns a value.
- No `?? 0` for something that a user will read.
