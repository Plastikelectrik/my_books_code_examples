KILL_SWITCH_FILE = "/home/agentops/AGENT_HALT"

def check_kill_switch():
    if os.path.exists(KILL_SWITCH_FILE):
        raise RuntimeError("Agent halted: kill switch active")

# Check at the top of every loop iteration:
# check_kill_switch()

# To activate: touch /home/agentops/AGENT_HALT
# To resume:   rm /home/agentops/AGENT_HALT
