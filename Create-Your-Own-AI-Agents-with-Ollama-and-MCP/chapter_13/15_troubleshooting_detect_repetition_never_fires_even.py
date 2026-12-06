# Confirm tool_calls arguments are compared as consistently
# formatted strings — dict key ordering differences can make
# identical calls compare as unequal:
print(str(call["function"]["arguments"]))
