# Book: Claude Code for DevOps — Example 102
moved {
  from = aws_sqs_queue.this[0]
  to   = module.queue["rates-in"].aws_sqs_queue.main
}

moved {
  from = aws_sqs_queue.this[1]
  to   = module.queue["rates-out"].aws_sqs_queue.main
}

moved {
  from = aws_sqs_queue.dlq[0]
  to   = module.queue["rates-in"].aws_sqs_queue.dlq
}
