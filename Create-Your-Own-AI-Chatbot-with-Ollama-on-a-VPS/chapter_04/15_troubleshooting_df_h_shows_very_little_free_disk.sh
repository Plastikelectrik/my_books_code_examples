# Check what’s consuming space before downloading models:
sudo du -sh /var/* 2>/dev/null | sort -rh | head -10
# Consider resizing the VPS’s disk from your provider’s dashboard.
