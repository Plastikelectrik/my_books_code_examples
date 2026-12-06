research_fn, research_def = make_subagent_tool(
    "research_agent",
    "Delegate a research task: searching for and gathering information on a topic.",
    "You are a research specialist. Use web_search and fetch_page to gather accurate, sourced information. Be thorough but concise.",
    {"web_search": web_search, "fetch_page": fetch_page},
    [web_search_def, fetch_page_def],
)

writer_fn, writer_def = make_subagent_tool(
    "writer_agent",
    "Delegate a writing task: drafting text based on provided information.",
    "You are a writing specialist. Produce clear, well-organized prose based on the information given to you. Do not invent facts not present in your input.",
    {},  # no tools needed — pure writing
    [],
)

reviewer_fn, reviewer_def = make_subagent_tool(
    "reviewer_agent",
    "Delegate a review task: checking a piece of text for accuracy and clarity issues.",
    "You are a review specialist. Read the given text critically and list specific, actionable issues — do not simply praise it.",
    {},
    [],
)
