# Reusing web_search and fetch_page from Chapter 11:
research_fn, research_def = make_subagent_tool(
    "research_agent",
    "Delegate a research task requiring web search.",
    "You are a research specialist. Use web_search and fetch_page.",
    {"web_search": web_search, "fetch_page": fetch_page},
    [web_search_tool_def, fetch_page_tool_def],
)

writer_fn, writer_def = make_subagent_tool(
    "writer_agent", "Delegate a writing task.",
    "You are a writing specialist. Write clearly based on given information.",
    {}, [],
)

ORCHESTRATOR_TOOLS = {"research_agent": research_fn, "writer_agent": writer_fn}
ORCHESTRATOR_TOOL_DEFS = [research_def, writer_def]

result = run_orchestrator(
    "Research current best practices for home composting and write a short beginner guide.",
    ORCHESTRATOR_TOOLS, ORCHESTRATOR_TOOL_DEFS,
)
print(result)
