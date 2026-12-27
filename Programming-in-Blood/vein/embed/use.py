import ctypes
import json
import sys

library = ctypes.CDLL(sys.argv[1])
call = library.vein_summarize
call.restype = ctypes.c_uint32
call.argtypes = [
    ctypes.c_char_p, ctypes.c_size_t,
    ctypes.c_char_p, ctypes.c_size_t,
]


def summarize(text: bytes) -> dict:
    size = call(text, len(text), None, 0)
    out = ctypes.create_string_buffer(size)
    call(text, len(text), out, size)
    return json.loads(out.raw)


with open(sys.argv[2], "rb") as file:
    result = summarize(file.read())
for kind in result["kinds"]:
    print(kind["times"], kind["name"])
