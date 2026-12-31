"""python -m ticket_router.exam: ten tickets, a real model.

The truth is written by us from the tickets, before the run.
A queue is right when it equals the truth. A doubt is never right.
"""

from kit.exam import Exam
from kit.model import Local

from .router import QUEUES, route

TRUTH = {
    "I was charged twice for my May subscription.": "billing",
    "The app crashes every time I open the camera page.": "technical",
    "I cannot log in since I changed my password.": "account",
    "Please send me a copy of my last invoice.": "billing",
    "Export to PDF shows a blank page.": "technical",
    "How do I change the email address on my profile?": "account",
    "Can I get a refund for the unused months?": "billing",
    "Do you have an office in Valencia?": "other",
    "The sync button spins forever and nothing updates.": "technical",
    "My account was locked after three wrong codes.": "account",
}

if __name__ == "__main__":
    exam, model = Exam("ticket router"), Local()
    for ticket, truth in TRUTH.items():
        queue, reason = route(ticket, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: {ticket}: {reason}")
        exam.check("in the list", ticket, queue in QUEUES, True)
        exam.check("right queue", ticket, queue, truth)
    ok = exam.report(**{"in the list": 10, "right queue": 8})
    raise SystemExit(0 if ok else 1)
