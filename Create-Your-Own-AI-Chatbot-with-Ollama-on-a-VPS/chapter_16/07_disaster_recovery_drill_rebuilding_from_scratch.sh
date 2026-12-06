cd ~/chatbot
git init
echo -e 'venv/\nchatbot.db\n__pycache__/\n*.pyc' > .gitignore
git add .
git commit -m "Initial chatbot backend"
# Then add a remote and push, following your provider’s own instructions
