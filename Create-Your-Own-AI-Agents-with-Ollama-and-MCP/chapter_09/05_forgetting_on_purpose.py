def forget(pattern):
    conn = sqlite3.connect(DB_PATH)
    cur = conn.execute("DELETE FROM memories WHERE content LIKE ?", (f"%{pattern}%",))
    conn.commit()
    deleted = cur.rowcount
    conn.close()
    return deleted

forget_tool = {
    "type": "function",
    "function": {
        "name": "forget_fact",
        "description": "Remove a previously remembered fact that is no longer accurate or relevant.",
        "parameters": {
            "type": "object",
            "properties": {"pattern": {"type": "string", "description": "Text to match against stored facts"}},
            "required": ["pattern"],
        },
    },
}

TOOLS["forget_fact"] = lambda pattern: f"Removed {forget(pattern)} matching memory/memories."
TOOL_DEFS.append(forget_tool)
