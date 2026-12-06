import tuning
import player

tuning.write_defaults("tuning.json")
text = open("tuning.json").read().replace("1800", "1500")
open("tuning.json", "w").write(text)
print(tuning.load("tuning.json"))
print(player.GRAVITY)
