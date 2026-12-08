# Book: Claude Code for DevOps — Example 101
variable "name" {
  description = "Queue name without the .fifo suffix."
  type        = string
  validation {
    condition     = can(regex("^[a-z0-9-]{3,70}$",
                      var.name))
    error_message = "Use 3-70 lowercase, digits, -."
  }
}

variable "kms_key_arn" {
  description = "KMS key ARN for SSE on both queues."
  type        = string
}

variable "max_receive_count" {
  description = "Receives before moving to the DLQ."
  type        = number
  default     = 5
}

variable "tags" {
  description = "Tags; must include team and env."
  type        = map(string)
  validation {
    condition = alltrue([for k in ["team", "env"] :
                  contains(keys(var.tags), k)])
    error_message = "tags must include team and env."
  }
}
