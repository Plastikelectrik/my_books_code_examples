# Confirm which backup file was actually restored — the daily
# schedule means up to 24 hours of data can be missing from the
# most recent backup if something failed between runs:
ls -lt ~/backups/ | head -5
