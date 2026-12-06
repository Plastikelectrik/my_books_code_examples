git bisect start
git bisect bad              # current version is broken
git bisect good e2d5c08     # this old version was fine
# Git checks out a commit in the middle; test it, then:
git bisect good             # or: git bisect bad
# repeat until Git names the first bad commit
git bisect reset
