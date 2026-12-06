async def run_parallel_subagents(tasks_and_fns):
    results = await asyncio.gather(*[
        fn(task) for fn, task in tasks_and_fns
    ])
    return results
