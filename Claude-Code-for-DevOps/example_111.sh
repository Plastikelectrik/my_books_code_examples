#!/bin/bash
# Book: Claude Code for DevOps — Example 111
BACKUP_DIR=$1
DAYS=$2
cd $BACKUP_DIR
for f in `ls | grep .tar.gz`; do
  AGE=$(( (`date +%s` - `stat -c %Y $f`) / 86400 ))
  if [ $AGE -gt $DAYS ]; then
    rm -rf $f
    echo deleted $f
  fi
done
aws s3 sync . s3://lumen-backups/ --delete
