cd ~/mcp-server
pip freeze > requirements.txt
git init
echo -e 'venv/\nnotes/\n__pycache__/' > .gitignore
git add .
git commit -m "Initial notes MCP server"
