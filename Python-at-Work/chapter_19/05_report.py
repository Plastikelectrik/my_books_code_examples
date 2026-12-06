# report.py
import os
import json

def summary(orders):
    total = 0
    for o in orders:
        total += o["total"]
    if total == None:
        return "none"
    try:
        return f"{total:.2f}"
    except:
        return "error"
