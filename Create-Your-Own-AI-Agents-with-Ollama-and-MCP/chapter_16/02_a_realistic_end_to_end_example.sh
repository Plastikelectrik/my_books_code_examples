curl -X POST https://agent.yourdomain.com/goals \
  -H "Content-Type: application/json" \
  -d '{"goal": "Research three benefits of morning exercise, save a note summarizing them, and remember my preference for concise summaries going forward."}'
# {"job_id": "a1b2c3...", "status": "queued"}

curl https://agent.yourdomain.com/jobs/a1b2c3.../trace
# Shows: web_search called, fetch_page called twice, add_note called,
# remember_fact called — the full reasoning trace, per Chapter 15

curl https://agent.yourdomain.com/goals/a1b2c3...
# {"status": "completed", "result": "I researched morning exercise ..."}
