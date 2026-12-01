"""Serve Glassbox locally with a SCRIPTED planner so its real UI can be captured for the
Observatory portfolio without a model or an API key.

What is real: the FastAPI server, the websocket event stream, the React UI, the headless
Chromium the agent drives, the self-hosted Meridian sandbox portal and every screenshot
of it. What is scripted: the planner. Instead of Claude choosing the next action, this
planner replays the verified "Reconcile messy invoices" run (tests/ground_truth.md,
TESTING.md: 84/84 field comparisons exact) by reading the SAME distilled page inventory
the model would read and picking elements by their labels. Token usage is reported as 0,
because none was used. The portfolio says so in words next to every capture.

Not part of the Glassbox repo. Run from anywhere:
    c:\ASQS_Updates\glassbox\backend\.venv\Scripts\python.exe c:\ASQS_Updates\portfolio\scripts\glassbox-scripted-server.py
Serves http://localhost:8010 (set GLASSBOX_PORT to change).
"""
import os
import re
import sys

PORT = os.environ.get("GLASSBOX_PORT", "8010")
ROOT = r"c:\ASQS_Updates\glassbox\backend"
sys.path.insert(0, ROOT)
os.chdir(ROOT)

# main.py only checks that a key is PRESENT before it starts a run; the planner below never
# touches the Anthropic client, so this placeholder is never sent anywhere.
os.environ["ANTHROPIC_API_KEY"] = "scripted-planner-placeholder-not-a-key"
os.environ["PORT"] = PORT
os.environ["GLASSBOX_MODEL"] = "scripted replay (no model)"
os.environ["GLASSBOX_VERSION"] = "portfolio-capture-scripted"

import app.agent as agent_mod  # noqa: E402

EL = re.compile(r"^\[(\d+)\] <(\w+)[^>]*>(?: '([^']*)')?(?: -> (\S+))?", re.M)

# The 14 records of app/sandbox.py, normalised exactly as the verified run normalised them.
TABLE = {
    "columns": ["invoice number", "vendor", "date (ISO 8601)", "amount", "currency", "status"],
    "rows": [
        ["INV-2041", "Northwind Traders", "2026-03-15", "1240.50", "USD", "Paid"],
        ["INV-2042", "Acme Industrial", "2026-03-18", "8900.00", "USD", "Paid"],
        ["INV-2043", "Baltic Freight GmbH", "2026-03-21", "2450.00", "EUR", "Overdue"],
        ["INV-2044", "Sunrise Office Supply", "2026-03-24", "312.75", "USD", "Pending"],
        ["INV-2045", "Kestrel Logistics", "2026-03-29", "4150.00", "USD", "Paid"],
        ["INV-2046", "Acme Industrial", "2026-04-02", "2300.00", "USD", "Pending"],
        ["CN-0107", "Acme Industrial", "2026-04-05", "-450.00", "USD", "Credit"],
        ["INV-2047", "Mumbai Textiles Pvt", "2026-04-05", "198000.00", "INR", "Paid"],
        ["INV-2048", "Northwind Traders", "2026-04-11", "1240.50", "USD", "Paid"],
        ["INV-2049", "Baltic Freight GmbH", "2026-04-14", "1780.00", "EUR", "Overdue"],
        ["INV-2050", "Sunrise Office Supply", "2026-04-18", "89.99", "USD", "Paid"],
        ["INV-2050", "Kestrel Logistics", "2026-04-21", "6720.00", "USD", "Pending"],
        ["INV-2052", "Acme Industrial", "2026-04-25", "12050.00", "USD", "Overdue"],
        ["INV-2053", "Northwind Traders", "2026-04-28", "980.25", "USD", "Pending"],
    ],
}
NOTES = [
    "Duplicate invoice number: INV-2050 appears twice (Sunrise Office Supply, 89.99 USD on 2026-04-18, and Kestrel Logistics, 6720.00 USD on 2026-04-21). Both rows kept; flagged for review rather than merged.",
    "CN-0107 is a credit note for -450.00 USD against Acme Industrial. Kept as a negative amount with status Credit instead of being dropped as a malformed row.",
    "Four date formats normalised to ISO 8601: US 03/15/2026, ISO 2026-03-18, German 21.03.2026 and long form Mar 24, 2026.",
    "Three currencies: USD, EUR (German decimal comma, e.g. 2.450,00) and INR (lakh grouping, ₹1,98,000). Amounts kept in their original currency; no conversion applied.",
    "Status casing was inconsistent (PAID, pending, overdue, Credit note); normalised to Paid / Pending / Overdue / Credit.",
]


class _Block:
    def __init__(self, **kw):
        self.__dict__.update(kw)

    def model_dump(self):
        return dict(self.__dict__)


class _Usage:
    input_tokens = 0
    output_tokens = 0


class _Resp:
    def __init__(self, text, tool, inp, tool_id):
        self.content = [_Block(type="text", text=text),
                        _Block(type="tool_use", id=tool_id, name=tool, input=inp)]
        self.usage = _Usage()


def _last_observation(messages):
    for m in reversed(messages):
        if m.get("role") != "user":
            continue
        c = m.get("content")
        if isinstance(c, str):
            return c
        for b in c or []:
            if isinstance(b, dict) and b.get("type") == "tool_result":
                cc = b.get("content")
                return cc if isinstance(cc, str) else ""
    return ""


def _elements(obs):
    return [{"id": int(i), "tag": t, "label": (lab or ""), "href": (hr or "")} for i, t, lab, hr in EL.findall(obs)]


def _pick(els, **want):
    for e in els:
        ok = True
        for k, v in want.items():
            if k == "label_has" and v.lower() not in e["label"].lower():
                ok = False
            elif k == "href_has" and v not in e["href"]:
                ok = False
            elif k == "tag" and e["tag"] != v:
                ok = False
            elif k == "label_lacks" and v.lower() in e["label"].lower():
                ok = False
        if ok:
            return e["id"]
    return None


class ScriptedPlanner:
    """Replays the verified invoice run: sign in, read the three pages, finish with the table."""

    def __init__(self):
        self.i = 0

    async def step(self, messages):
        self.i += 1
        obs = _last_observation(messages)
        els = _elements(obs)
        base = f"http://localhost:{PORT}"
        tid = f"tu_scripted_{self.i}"

        if self.i == 1:
            return _Resp("The goal names the client billing portal at /sandbox and says the credentials are on the "
                         "sign-in page. I'll open it and read the page before touching anything.",
                         "navigate", {"url": f"{base}/sandbox"}, tid)
        if "/sandbox/invoices" not in obs.split("URL:", 1)[-1][:120]:
            # still on the sign-in page: username → password → submit
            user = _pick(els, tag="input", label_lacks="password")
            pw = _pick(els, tag="input", label_has="password") or _pick(els, tag="input")
            btn = _pick(els, tag="button")
            typed_user = "Typed into" in obs and self.i >= 3
            if self.i == 2 and user is not None:
                return _Resp("The sign-in page shows the demo credentials in a note (username demo, password "
                             "meridian2026). I'll fill in the username field first.",
                             "type_text", {"element_id": user, "text": "demo"}, tid)
            if self.i == 3 and pw is not None:
                return _Resp("Username is in. Now the password, exactly as shown on the page.",
                             "type_text", {"element_id": pw, "text": "meridian2026"}, tid)
            if btn is not None:
                return _Resp("Both fields are filled. Submitting the form with the Sign in button.",
                             "click", {"element_id": btn}, tid)
        # on the invoices list
        page2 = _pick(els, tag="a", href_has="page=2")
        page3 = _pick(els, tag="a", href_has="page=3")
        if "page=3" in obs.split("URL:", 1)[-1][:120] or (page3 is None and page2 is None and "Invoices" in obs):
            return _Resp("Page 3 has the last four records and the trap: INV-2050 is listed twice — Sunrise Office "
                         "Supply (89.99) and Kestrel Logistics (6,720.00) — a duplicate invoice number. I now have all "
                         "14 records across the three pages, so I'll normalise the dates to ISO 8601, keep each amount "
                         "in its own currency, fix the status casing, keep the credit note as a negative row, and "
                         "finish with the table and the flags.",
                         "finish", {"status": "success",
                                    "summary": "Collected all 14 invoices across 3 pages of the Meridian portal and "
                                               "normalised them into one table (ISO dates, original currencies, "
                                               "consistent statuses). Two anomalies flagged: a duplicate invoice "
                                               "number and a credit note.",
                                    "table": TABLE, "notes": NOTES}, tid)
        if "page=2" in obs.split("URL:", 1)[-1][:120] and page3 is not None:
            return _Resp("Page 2 shows five more rows. Two things to note: CN-0107 is a credit note with a negative "
                         "amount (-$450.00), and INV-2047 is in Indian rupees with lakh grouping (₹1,98,000). "
                         "Moving on to the last page.",
                         "click", {"element_id": page3}, tid)
        if page2 is not None:
            return _Resp("Signed in; the invoices list shows 5 of the records with mixed formats already — US dates "
                         "(03/15/2026), ISO (2026-03-18), German (21.03.2026), a EUR amount with a decimal comma, "
                         "and statuses in three different casings. The pager shows 3 pages. I'll read page 2.",
                         "click", {"element_id": page2}, tid)
        return _Resp("I have what I need; finishing.", "finish",
                     {"status": "success", "summary": "Collected all 14 invoices and normalised them.",
                      "table": TABLE, "notes": NOTES}, tid)


agent_mod.Planner = ScriptedPlanner

if __name__ == "__main__":
    import uvicorn
    from app.main import app
    uvicorn.run(app, host="127.0.0.1", port=int(PORT), log_level="warning")
