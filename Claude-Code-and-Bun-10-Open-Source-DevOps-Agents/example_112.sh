export CLAUDE_CONFIG_DIR=$(mktemp -d)
claude plugin validate crew/plugin --strict | tail -n 1
