---
name: review
description: Reviews a finished exercise as a kind teacher
argument-hint: "[file]"
disable-model-invocation: true
---

Read $ARGUMENTS and run its tests. Then tell me:

1. One thing that is well solved, and why.
2. One case that my tests do not cover. Describe the
   situation. Do not write the test.
3. One name or one line that would be hard to read in a month.

Nothing else. Do not rewrite anything.
