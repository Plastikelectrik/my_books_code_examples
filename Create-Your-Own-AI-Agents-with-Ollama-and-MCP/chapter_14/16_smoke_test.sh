#!/bin/bash
# smoke_test.sh
curl -sf http://127.0.0.1:8100/health | grep -q '"status":"ok"' && echo "OK: health" || echo "FAIL: health"
JOB=$(curl -s -X POST http://127.0.0.1:8100/goals -d '{"goal": "Say hello."}' | jq -r .job_id)
sleep 5
curl -s http://127.0.0.1:8100/goals/$JOB | grep -q completed && echo "OK: job completed" || echo "WARN: check job status manually"
