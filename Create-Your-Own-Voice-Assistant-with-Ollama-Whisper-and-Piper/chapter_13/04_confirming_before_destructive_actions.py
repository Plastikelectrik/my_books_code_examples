CONFIRM_REQUIRED = {"save_voice_note"}

VOICE_SYSTEM_PROMPT_WITH_TOOLS = (
    VOICE_SYSTEM_PROMPT +
    " Before taking an action like saving a note, briefly confirm what you're "
    "about to do and ask if that's correct, unless the user has already clearly confirmed."
)
