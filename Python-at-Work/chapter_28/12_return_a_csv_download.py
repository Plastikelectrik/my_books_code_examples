import csv
import io
from fastapi.responses import Response

@app.get("/tickets.csv")
def tickets_csv():
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["id", "order_ref", "status"])
    for t in TICKETS.values():
        writer.writerow([t.id, t.order_ref, t.status])
    return Response(buf.getvalue(), media_type="text/csv")
