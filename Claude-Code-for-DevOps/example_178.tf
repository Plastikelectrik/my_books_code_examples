# Book: Claude Code for DevOps — Example 178
terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}

variable "names" {
  type    = list(string)
  default = ["alpha", "beta", "gamma"]
}

resource "local_file" "config" {
  count    = length(var.names)
  filename = format("%s/out/%s.conf", path.module,
               var.names[count.index])
  content  = "name=${var.names[count.index]}\n"
}
