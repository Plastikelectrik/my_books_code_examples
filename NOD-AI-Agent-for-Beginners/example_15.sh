# Book: Nod AI Agent for Beginners — Example 15
cat nod-linux-x64.flatpak.part[0-9][0-9] \
  > nod-linux-x64.flatpak
sha256sum --check SHA256SUMS-linux-x64
flatpak install --user ./nod-linux-x64.flatpak
