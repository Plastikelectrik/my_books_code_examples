# Bun from Zero to Production: example files

Companion code for the book by Oscar Gomez. Each file has the name shown next to its example number.

## How to run them

1. Install Bun 1.5 or later: https://bun.com
2. Run `bun install` in this folder.
3. Run an example: `bun example_01.ts`

- The PostgreSQL examples (chapter 10) read `DATABASE_URL`, and the MariaDB one reads `MYSQL_URL`. They create and DROP small tables, so use an empty test database.
- The Redis examples (chapter 11) use `redis://localhost:6379` unless `REDIS_URL` is set.
- The complete application is in `taskforge/`. Run `bun install` and `bun dev` there.
- `cart.ts`, `messy.ts`, `wrong.ts`, and `total.test.ts` contain mistakes on purpose.

| No. | Title | File | Chapter |
|---|---|---|---|
| 01 | A server and a database in one file | `example_01.ts` | Chapter 1. Why Bun |
| 02 | Types are erased when a file runs | `example_02.ts` | Chapter 2. Your First Project |
| 03 | One-line programs | `example_03.sh` | Chapter 2. Your First Project |
| 04 | Project scripts | `package-scripts.json` | Chapter 2. Your First Project |
| 05 | Reading arguments | `example_05.ts` | Chapter 2. Your First Project |
| 06 | Parsing options | `example_06.ts` | Chapter 2. Your First Project |
| 07 | Reading settings from the environment | `example_07.ts` | Chapter 2. Your First Project |
| 08 | TaskForge as a command-line tool | `example_08.ts` | Chapter 2. Your First Project |
| 09 | A TaskForge session | `example_09.sh` | Chapter 2. Your First Project |
| 10 | Validating data that comes from outside | `example_10.ts` | Chapter 2. Your First Project |
| 11 | Declaring a command | `package-bin.json` | Chapter 2. Your First Project |
| 12 | A path alias | `tsconfig-paths.json` | Chapter 3. Inside the Runtime |
| 13 | A module that keeps state | `counter.ts` | Chapter 3. Inside the Runtime |
| 14 | Importing the same module twice | `example_14.ts` | Chapter 3. Inside the Runtime |
| 15 | Finding files next to the current module | `example_15.ts` | Chapter 3. Inside the Runtime |
| 16 | A configuration file | `settings.toml` | Chapter 3. Inside the Runtime |
| 17 | Importing configuration and text | `example_17.ts` | Chapter 3. Inside the Runtime |
| 18 | A union instead of an enum | `example_18.ts` | Chapter 3. Inside the Runtime |
| 19 | Predict the order | `example_19.ts` | Chapter 3. Inside the Runtime |
| 20 | Measuring how a long calculation delays a timer | `example_20.ts` | Chapter 3. Inside the Runtime |
| 21 | Letting the loop breathe | `example_21.ts` | Chapter 3. Inside the Runtime |
| 22 | Sequential and concurrent waiting | `example_22.ts` | Chapter 3. Inside the Runtime |
| 23 | Limiting concurrency | `example_23.ts` | Chapter 3. Inside the Runtime |
| 24 | Cancelling work that takes too long | `example_24.ts` | Chapter 3. Inside the Runtime |
| 25 | Working with versions | `example_25.ts` | Chapter 4. Packages and Workspaces |
| 26 | Following a dependency | `example_26.sh` | Chapter 4. Packages and Workspaces |
| 27 | Allowing one install script | `package-trust.json` | Chapter 4. Packages and Workspaces |
| 28 | A waiting period for new versions | `bunfig-age.toml` | Chapter 4. Packages and Workspaces |
| 29 | Creating a workspace | `example_29.sh` | Chapter 4. Packages and Workspaces |
| 30 | A shared catalog of versions | `package-catalog.json` | Chapter 4. Packages and Workspaces |
| 31 | A private registry | `bunfig-registry.toml` | Chapter 4. Packages and Workspaces |
| 32 | Writing and reading a file | `example_32.ts` | Chapter 5. Files, Streams, and Binary Data |
| 33 | Reading a file that may not exist | `example_33.ts` | Chapter 5. Files, Streams, and Binary Data |
| 34 | What Bun.write accepts | `example_34.ts` | Chapter 5. Files, Streams, and Binary Data |
| 35 | Replacing a file safely | `example_35.ts` | Chapter 5. Files, Streams, and Binary Data |
| 36 | Incremental writing | `example_36.ts` | Chapter 5. Files, Streams, and Binary Data |
| 37 | Creating folders and finding files | `example_37.ts` | Chapter 5. Files, Streams, and Binary Data |
| 38 | Counting lines with constant memory | `example_38.ts` | Chapter 5. Files, Streams, and Binary Data |
| 39 | Compressing a stream | `example_39.ts` | Chapter 5. Files, Streams, and Binary Data |
| 40 | A generator as the body of a response | `example_40.ts` | Chapter 5. Files, Streams, and Binary Data |
| 41 | Characters and bytes are different things | `example_41.ts` | Chapter 5. Files, Streams, and Binary Data |
| 42 | Detecting the real type of a file | `example_42.ts` | Chapter 5. Files, Streams, and Binary Data |
| 43 | Reading numbers from bytes | `example_43.ts` | Chapter 5. Files, Streams, and Binary Data |
| 44 | Hashing a file in pieces | `example_44.ts` | Chapter 5. Files, Streams, and Binary Data |
| 45 | Parsing common formats | `example_45.ts` | Chapter 5. Files, Streams, and Binary Data |
| 46 | Finding duplicate files | `example_46.ts` | Chapter 5. Files, Streams, and Binary Data |
| 47 | Running commands with the Bun shell | `example_47.ts` | Chapter 6. Shell, Processes, and Workers |
| 48 | Inserted values are never executed | `example_48.ts` | Chapter 6. Shell, Processes, and Workers |
| 49 | Handling a failed command | `example_49.ts` | Chapter 6. Shell, Processes, and Workers |
| 50 | Checks before a release | `example_50.ts` | Chapter 6. Shell, Processes, and Workers |
| 51 | Starting a process | `example_51.ts` | Chapter 6. Shell, Processes, and Workers |
| 52 | Input, time limits, and cancellation | `example_52.ts` | Chapter 6. Shell, Processes, and Workers |
| 53 | The child process | `child.ts` | Chapter 6. Shell, Processes, and Workers |
| 54 | The parent process | `example_54.ts` | Chapter 6. Shell, Processes, and Workers |
| 55 | A worker that counts prime numbers | `prime-worker.ts` | Chapter 6. Shell, Processes, and Workers |
| 56 | Dividing the work among workers | `example_56.ts` | Chapter 6. Shell, Processes, and Workers |
| 57 | A small pool of workers | `example_57.ts` | Chapter 6. Shell, Processes, and Workers |
| 58 | Understanding a schedule | `example_58.ts` | Chapter 6. Shell, Processes, and Workers |
| 59 | Reacting to a stop signal | `example_59.ts` | Chapter 6. Shell, Processes, and Workers |
| 60 | A server with routes | `example_60.ts` | Chapter 7. HTTP Servers and Routing |
| 61 | Reading each part of a request | `example_61.ts` | Chapter 7. HTTP Servers and Routing |
| 62 | Validation that explains itself | `validate.ts` | Chapter 7. HTTP Servers and Routing |
| 63 | Trying the validator | `example_63.ts` | Chapter 7. HTTP Servers and Routing |
| 64 | Errors that know their status | `http-error.ts` | Chapter 7. HTTP Servers and Routing |
| 65 | A task API | `example_65.ts` | Chapter 7. HTTP Servers and Routing |
| 66 | Wrapping handlers | `example_66.ts` | Chapter 7. HTTP Servers and Routing |
| 67 | Reading and writing cookies | `example_67.ts` | Chapter 7. HTTP Servers and Routing |
| 68 | Uploading a file | `example_68.ts` | Chapter 7. HTTP Servers and Routing |
| 69 | Calling another service with care | `example_69.ts` | Chapter 7. HTTP Servers and Routing |
| 70 | A graceful shutdown | `example_70.ts` | Chapter 7. HTTP Servers and Routing |
| 71 | Sending progress with SSE | `example_71.ts` | Chapter 8. Real-Time Apps with WebSockets |
| 72 | An echo server | `example_72.ts` | Chapter 8. Real-Time Apps with WebSockets |
| 73 | Attaching data and rejecting strangers | `example_73.ts` | Chapter 8. Real-Time Apps with WebSockets |
| 74 | Subscriptions and publications | `example_74.ts` | Chapter 8. Real-Time Apps with WebSockets |
| 75 | Typed messages with validation | `protocol.ts` | Chapter 8. Real-Time Apps with WebSockets |
| 76 | A shared board | `example_76.ts` | Chapter 8. Real-Time Apps with WebSockets |
| 77 | A client that reconnects | `example_77.ts` | Chapter 8. Real-Time Apps with WebSockets |
| 78 | Creating a table and using it | `example_78.ts` | Chapter 9. SQLite |
| 79 | Why parameters matter | `example_79.ts` | Chapter 9. SQLite |
| 80 | All or nothing | `example_80.ts` | Chapter 9. SQLite |
| 81 | Inserting many rows | `example_81.ts` | Chapter 9. SQLite |
| 82 | Opening a database correctly | `open-db.ts` | Chapter 9. SQLite |
| 83 | A migration system in twenty lines | `migrate.ts` | Chapter 9. SQLite |
| 84 | Running the migrations twice | `example_84.ts` | Chapter 9. SQLite |
| 85 | Seeing the effect of an index | `example_85.ts` | Chapter 9. SQLite |
| 86 | Rows with methods | `example_86.ts` | Chapter 9. SQLite |
| 87 | A repository of tasks | `example_87.ts` | Chapter 9. SQLite |
| 88 | A backup without stopping | `example_88.ts` | Chapter 9. SQLite |
| 89 | First contact with PostgreSQL | `example_89.ts` | Chapter 10. PostgreSQL and MySQL |
| 90 | Inserting objects and using lists | `example_90.ts` | Chapter 10. PostgreSQL and MySQL |
| 91 | Column names in JavaScript style | `example_91.ts` | Chapter 10. PostgreSQL and MySQL |
| 92 | Configuring the pool | `example_92.ts` | Chapter 10. PostgreSQL and MySQL |
| 93 | A transaction in PostgreSQL | `example_93.ts` | Chapter 10. PostgreSQL and MySQL |
| 94 | A race and its solution | `example_94.ts` | Chapter 10. PostgreSQL and MySQL |
| 95 | Listening and notifying | `example_95.ts` | Chapter 10. PostgreSQL and MySQL |
| 96 | The same client with MariaDB | `example_96.ts` | Chapter 10. PostgreSQL and MySQL |
| 97 | Migrations from a folder | `example_97.ts` | Chapter 10. PostgreSQL and MySQL |
| 98 | Basic operations | `example_98.ts` | Chapter 11. Redis and S3 Storage |
| 99 | A cache with expiration | `example_99.ts` | Chapter 11. Redis and S3 Storage |
| 100 | Sharing work in progress | `example_100.ts` | Chapter 11. Redis and S3 Storage |
| 101 | A limit of requests per client | `example_101.ts` | Chapter 11. Redis and S3 Storage |
| 102 | Connecting two servers through Redis | `example_102.ts` | Chapter 11. Redis and S3 Storage |
| 103 | A tiny stand-in for S3 | `fake-s3.ts` | Chapter 11. Redis and S3 Storage |
| 104 | Storing and reading objects | `example_104.ts` | Chapter 11. Redis and S3 Storage |
| 105 | Authorizing a direct upload | `example_105.ts` | Chapter 11. Redis and S3 Storage |
| 106 | Hashing and verifying passwords | `example_106.ts` | Chapter 12. Authentication and Security |
| 107 | A session store | `sessions.ts` | Chapter 12. Authentication and Security |
| 108 | Registration, login, and logout | `example_108.ts` | Chapter 12. Authentication and Security |
| 109 | The owner is part of the query | `example_109.ts` | Chapter 12. Authentication and Security |
| 110 | Escaping text and adding a policy | `example_110.ts` | Chapter 12. Authentication and Security |
| 111 | Tokens against forged requests | `example_111.ts` | Chapter 12. Authentication and Security |
| 112 | Configuration checked at startup | `example_112.ts` | Chapter 12. Authentication and Security |
| 113 | Verifying a signed webhook | `example_113.ts` | Chapter 12. Authentication and Security |
| 114 | A file with several defects | `cart.ts` | Chapter 13. Type Checking, Linting, and Formatting |
| 115 | A strict configuration | `tsconfig.json` | Chapter 13. Type Checking, Linting, and Formatting |
| 116 | Checking the types | `example_116.sh` | Chapter 13. Type Checking, Linting, and Formatting |
| 117 | A cast is a promise, not a conversion | `example_117.ts` | Chapter 13. Type Checking, Linting, and Formatting |
| 118 | Looking for suspicious code | `example_118.sh` | Chapter 13. Type Checking, Linting, and Formatting |
| 119 | Configuration of the linter | `bunfig-lint.toml` | Chapter 13. Type Checking, Linting, and Formatting |
| 120 | Before formatting | `messy.ts` | Chapter 13. Type Checking, Linting, and Formatting |
| 121 | Formatting a file | `example_121.sh` | Chapter 13. Type Checking, Linting, and Formatting |
| 122 | Configuration of the formatter | `bunfig-fmt.toml` | Chapter 13. Type Checking, Linting, and Formatting |
| 123 | A hook that runs before each commit | `pre-commit.sh` | Chapter 13. Type Checking, Linting, and Formatting |
| 124 | A single command for everything | `package-verify.json` | Chapter 13. Type Checking, Linting, and Formatting |
| 125 | States that cannot contradict each other | `example_125.ts` | Chapter 13. Type Checking, Linting, and Formatting |
| 126 | Identifiers that cannot be mixed up | `example_126.ts` | Chapter 13. Type Checking, Linting, and Formatting |
| 127 | The function we want to test | `slug.ts` | Chapter 14. Testing |
| 128 | Its tests | `slug.test.ts` | Chapter 14. Testing |
| 129 | Objects, decimals, errors, and promises | `matchers.test.ts` | Chapter 14. Testing |
| 130 | A test with an error | `total.test.ts` | Chapter 14. Testing |
| 131 | A table of cases | `priority.test.ts` | Chapter 14. Testing |
| 132 | A new database for each test | `store.test.ts` | Chapter 14. Testing |
| 133 | An application that can be tested | `app.ts` | Chapter 14. Testing |
| 134 | Tests through HTTP | `app.test.ts` | Chapter 14. Testing |
| 135 | Replacing the sending of emails | `invite.test.ts` | Chapter 14. Testing |
| 136 | Traveling through time | `expiry.test.ts` | Chapter 14. Testing |
| 137 | An inline snapshot | `email.test.ts` | Chapter 14. Testing |
| 138 | Errors with context | `example_138.ts` | Chapter 15. Debugging and Performance |
| 139 | Variations of the console | `example_139.ts` | Chapter 15. Debugging and Performance |
| 140 | Structured logs with a request id | `example_140.ts` | Chapter 15. Debugging and Performance |
| 141 | Percentiles tell a different story | `example_141.ts` | Chapter 15. Debugging and Performance |
| 142 | A small and honest benchmark | `example_142.ts` | Chapter 15. Debugging and Performance |
| 143 | A program with a slow part | `example_143.ts` | Chapter 15. Debugging and Performance |
| 144 | Profiling the program | `example_144.sh` | Chapter 15. Debugging and Performance |
| 145 | The same result with an index | `example_145.ts` | Chapter 15. Debugging and Performance |
| 146 | Watching the number of objects | `example_146.ts` | Chapter 15. Debugging and Performance |
| 147 | A cache with a maximum size | `example_147.ts` | Chapter 15. Debugging and Performance |
| 148 | The page | `index.html` | Chapter 16. Full-Stack Apps and Bundling |
| 149 | Modern CSS without additional tools | `styles.css` | Chapter 16. Full-Stack Apps and Bundling |
| 150 | The interface | `app.tsx` | Chapter 16. Full-Stack Apps and Bundling |
| 151 | A type shared by both sides | `shared.ts` | Chapter 16. Full-Stack Apps and Bundling |
| 152 | A server with an interface | `server.ts` | Chapter 16. Full-Stack Apps and Bundling |
| 153 | What the browser receives | `example_153.ts` | Chapter 16. Full-Stack Apps and Bundling |
| 154 | Building the complete application | `example_154.sh` | Chapter 16. Full-Stack Apps and Bundling |
| 155 | Which modules take up the most space | `example_155.ts` | Chapter 16. Full-Stack Apps and Bundling |
| 156 | Dividing the code in pieces | `example_156.ts` | Chapter 16. Full-Stack Apps and Bundling |
| 157 | Public variables only | `bunfig-static.toml` | Chapter 16. Full-Stack Apps and Bundling |
| 158 | HTML generated on the server | `example_158.tsx` | Chapter 16. Full-Stack Apps and Bundling |
| 159 | A plugin of your own | `example_159.ts` | Chapter 16. Full-Stack Apps and Bundling |
| 160 | A tool worth distributing | `lines.ts` | Chapter 17. Native Executables |
| 161 | Compiling and running it | `example_161.sh` | Chapter 17. Native Executables |
| 162 | An error that stops the compilation | `wrong.ts` | Chapter 17. Native Executables |
| 163 | Two different behaviors | `example_163.sh` | Chapter 17. Native Executables |
| 164 | Types that describe reality | `example_164.ts` | Chapter 17. Native Executables |
| 165 | The included file | `help.txt` | Chapter 17. Native Executables |
| 166 | Including a text file | `banner.ts` | Chapter 17. Native Executables |
| 167 | The effect of removing what is not used | `example_167.sh` | Chapter 17. Native Executables |
| 168 | Executables for several systems | `build-all.sh` | Chapter 17. Native Executables |
| 169 | A script to prepare a release | `example_169.ts` | Chapter 17. Native Executables |
| 170 | Test configuration | `bunfig-test.toml` | Chapter 18. Migrating from Node.js |
| 171 | An Express application on Bun | `example_171.ts` | Chapter 18. Migrating from Node.js |
| 172 | Scripts before and after | `package-migrated.json` | Chapter 18. Migrating from Node.js |
| 173 | Looking for native packages | `example_173.ts` | Chapter 18. Migrating from Node.js |
| 174 | Knowing where you are running | `example_174.ts` | Chapter 18. Migrating from Node.js |
| 175 | Verifying old hashes and renewing them | `example_175.ts` | Chapter 18. Migrating from Node.js |
| 176 | Replacing one route at a time | `example_176.ts` | Chapter 18. Migrating from Node.js |
| 177 | A server ready for production | `example_177.ts` | Chapter 19. Docker, CI, and Deployment |
| 178 | Building the image | `Dockerfile` | Chapter 19. Docker, CI, and Deployment |
| 179 | What must not enter the image | `dockerignore.txt` | Chapter 19. Docker, CI, and Deployment |
| 180 | An image with only the executable | `Dockerfile.min` | Chapter 19. Docker, CI, and Deployment |
| 181 | Local environment | `compose.yaml` | Chapter 19. Docker, CI, and Deployment |
| 182 | Checks on each change | `ci.yml` | Chapter 19. Docker, CI, and Deployment |
| 183 | A service for systemd | `taskforge.service` | Chapter 19. Docker, CI, and Deployment |
| 184 | Deployment with the option of going back | `deploy.sh` | Chapter 19. Docker, CI, and Deployment |
| 185 | Types and validation | `taskforge/src/shared/types.ts` | Chapter 20. Building TaskForge |
| 186 | Configuration of the server | `taskforge/src/server/config.ts` | Chapter 20. Building TaskForge |
| 187 | Tables and migrations | `taskforge/src/server/db.ts` | Chapter 20. Building TaskForge |
| 188 | Accounts and sessions | `taskforge/src/server/auth.ts` | Chapter 20. Building TaskForge |
| 189 | Projects and tasks with authorization | `taskforge/src/server/projects.ts` | Chapter 20. Building TaskForge |
| 190 | Errors, limits, and origin | `taskforge/src/server/http.ts` | Chapter 20. Building TaskForge |
| 191 | The application | `taskforge/src/server/app.ts` | Chapter 20. Building TaskForge |
| 192 | The entry point | `taskforge/src/main.ts` | Chapter 20. Building TaskForge |
| 193 | Talking to the server | `taskforge/src/client/api.ts` | Chapter 20. Building TaskForge |
| 194 | The page | `taskforge/src/client/index.html` | Chapter 20. Building TaskForge |
| 195 | The components | `taskforge/src/client/app.tsx` | Chapter 20. Building TaskForge |
| 196 | The styles | `taskforge/src/client/styles.css` | Chapter 20. Building TaskForge |
| 197 | Tests of the requirements | `taskforge/test/app.test.ts` | Chapter 20. Building TaskForge |
| 198 | The project | `taskforge/package.json` | Chapter 20. Building TaskForge |
| 199 | Strict types | `taskforge/tsconfig.json` | Chapter 20. Building TaskForge |
| 200 | The build script | `taskforge/build.ts` | Chapter 20. Building TaskForge |
| 201 | Files to leave alone | `taskforge/.gitignore` | Chapter 20. Building TaskForge |
| 202 | Complete verification | `example_202.sh` | Chapter 20. Building TaskForge |
| 203 | Building and starting it | `example_203.sh` | Chapter 20. Building TaskForge |
| 204 | A commented configuration | `bunfig-reference.toml` | Appendix A. Command and API Reference |
| 205 | Retrying with a growing wait | `example_205.ts` | Appendix B. Solutions and Hints for the Exercises |
| 206 | A wrapper with a time limit | `example_206.ts` | Appendix B. Solutions and Hints for the Exercises |
| 207 | Pending tasks for each project | `pending.sql` | Appendix B. Solutions and Hints for the Exercises |
| 208 | The corrected file | `example_208.ts` | Appendix B. Solutions and Hints for the Exercises |

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.
