def replace_document(source, text):
    with db.get_conn() as conn:
        conn.execute("DELETE FROM doc_chunks WHERE source = ?", (source,))
    add_document(source, text)
