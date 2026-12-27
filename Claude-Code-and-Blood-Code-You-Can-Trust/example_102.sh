blood map --sig 'ch08.*' | grep needs |
  sed -E 's/\(.* needs/ needs/'
