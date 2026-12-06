chmod 600 ~/.ssh/id_ed25519
# Owner read/write only — SSH refuses to use a private key with
# looser permissions than this, as a built-in safety check
chown chatops:chatops ~/chatbot/chatbot.db
# Sets both owner and group in one command
chmod 750 ~/chatbot
# Owner: full access; group: read+execute; others: none
