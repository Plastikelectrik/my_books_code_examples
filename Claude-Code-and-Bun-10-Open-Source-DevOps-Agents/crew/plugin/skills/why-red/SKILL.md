---
name: why-red
description: Explain why a pipeline or a CI job has failed. Use
  it when somebody asks why the build is red, or pastes a log.
allowed-tools: Bash(gh run view *), Bash(bun agents/detective/*)
---

# Why is it red?

1. Find the run. If the person did not say which one, use the
   last failed one of the branch: `gh run list --branch`.
2. Save it: `gh run view ID --log-failed > /tmp/job.log`
3. Ask the detective, from the folder of the crew:
   `bun agents/detective/main.ts /tmp/job.log`
4. Show its answer as it is, with the quote. If it says that it
   could not establish the cause, say so. Do not fill the gap
   with a guess.
5. Offer to look at the code together. Do not change anything
   until the person says yes.
