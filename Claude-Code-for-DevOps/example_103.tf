# Book: Claude Code for DevOps — Example 103
import {
  to = aws_security_group.legacy_bastion
  id = "sg-0a1b2c3d4e"
}

resource "aws_security_group" "legacy_bastion" {
  name        = "bastion-legacy"
  description = "Created manually in 2023"
  vpc_id      = module.vpc.vpc_id

  ingress {
    description = "SSH from office"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["203.0.113.0/24"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = { team = "platform", env = "staging" }
}
