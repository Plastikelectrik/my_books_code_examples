uv init invoice-bot
cd invoice-bot
uv add requests openpyxl
uv add --dev pytest ruff
uv run python -m invoice_bot
