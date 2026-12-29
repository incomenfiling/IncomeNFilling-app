"""One-time wording change for 1 January 2027 (owner approved 29 Dec 2026).

The belated-return date for AY 2026-27 is 31 December 2026. From 1 January this script moves the
belated/revised ITR page, the ITR page answer, the income tax hub answer and the due-date calendar
to what is still open. Run from web/:  python3 scripts/after_31_dec_2026.py
Do NOT run it if CBDT extends the date. It changes nothing unless every old text is found exactly
once. Delete this file in the same commit.
"""
import re, sys

SP, IQ, MX, CAL, SM = ("data/servicePages.js", "data/itrPage.js", "data/moduleExtras.js",
                       "app/tools/due-date-calendar/page.js", "app/sitemap.js")
START, END = '    slug: "belated-revised-itr-filing",', "\n  },\n"

PAGE = [
 ('updated: "2026-12-16"', 'updated: "2027-01-01"'),
 ('metaTitle: "Belated ITR Filing by 31 December 2026: Late Fee and Steps"',
  'metaTitle: "Missed the Belated ITR Date? Revised Return and ITR-U"'),
 ('"Missed the ITR due date? File a belated return for AY 2026-27 by 31 December 2026, from anywhere in India. We work out the late fee and interest first."',
  '"The belated return for AY 2026-27 closed on 31 December 2026. See who can still revise until 31 March 2027, and when an updated return (ITR-U) applies."'),
 ('"If you missed the due date for your income tax return for the financial year 2025-26, you can still file a belated return until 31 December 2026, with a late fee of ₹5,000, or ₹1,000 if your total income is ₹5 lakh or less. After that date the belated route closes and only an updated return with additional tax remains. We file belated and revised returns online for clients anywhere in India: we tell you the late fee and interest first,',
  '"The last date for a belated return for the financial year 2025-26 (AY 2026-27) was 31 December 2026. If you already filed and found a mistake, you can still revise until 31 March 2027, with a fee. If you never filed, the routes left are an updated return (ITR-U) with additional tax or, for a refund, a condonation request to the department. We handle these online for clients anywhere in India: we tell you which route is open, the fee and the tax first,'),
 ('"Taxpayers who did not file their return for AY 2026-27 by the due date"',
  '"Taxpayers who did not file for AY 2026-27 by 31 December 2026 and want to know what is still open"'),
 ('"For AY 2026-27 (income of FY 2025-26), it can be filed until 31 December 2026, or until assessment is completed if that comes earlier."',
  '"For AY 2026-27 (income of FY 2025-26), the last date was 31 December 2026. It can no longer be filed for that year."'),
 ('{ h: "What a belated return costs", items: [', '{ h: "The late fee and interest", items: ['),
 ('"A late fee under Section 234F: ₹5,000, or ₹1,000 if your total income is ₹5 lakh or less."',
  '"A return filed after its due date carries a late fee under Section 234F: ₹5,000, or ₹1,000 if your total income is ₹5 lakh or less."'),
 ('"Waiting until the last week is risky: portal problems, missing documents or a failed payment can push you past the date."',
  '"Waiting until the last week of a deadline is risky: portal problems, missing documents or a failed payment can push you past the date."'),
 ('"Revising on or before 31 December 2026 carries no fee. A revision filed from 1 January 2027 to 31 March 2027 attracts a fee under the new Section 234-I: ₹1,000 if your total income is ₹5 lakh or less, ₹5,000 otherwise."',
  '"A revision filed from 1 January 2027 to 31 March 2027 attracts a fee under the new Section 234-I: ₹1,000 if your total income is ₹5 lakh or less, ₹5,000 otherwise. Revisions filed up to 31 December 2026 carried no fee."'),
 ('"We confirm the scope, the late fee and the interest, in writing."',
  '"We confirm which route is open, the fee and any tax and interest, in writing."'),
 ('"Waiting until the last week of December"', '"Waiting until the last week of March to revise"'),
 ('{ h: "After 31 December: the updated return (ITR-U)", items: [', '{ h: "Never filed for the year: the updated return (ITR-U)", items: ['),
 ('"Once the belated window closes, a return for the year can only be filed as an updated return, within 48 months from the end of the assessment year."',
  '"The belated window for AY 2026-27 has closed, so a return for that year can only be filed as an updated return, within 48 months from the end of the assessment year."'),
 ('or to file a NIL or loss return. If you are owed a refund, 31 December is effectively your last chance to claim it."',
  'or to file a NIL or loss return. If you are owed a refund, see the condonation route below."'),
 ('], note: "This is why filing the belated return before 31 December is almost always cheaper. We check whether an updated return is allowed in your case before advising it." },',
  '], note: "We check whether an updated return is allowed in your case before advising it." },\n'
  '      { h: "Owed a refund and missed the date: condonation of delay", items: [\n'
  '        "In a case of genuine hardship, you can ask the department to accept a late return that claims a refund, under Section 119(2)(b) of the Income-tax Act, 1961.",\n'
  '        "CBDT Circular No. 11/2024 of 1 October 2024 allows such a request only within five years from the end of the assessment year.",\n'
  '        "You need the reason for the delay and papers that support it. The department decides, and it can refuse.",\n'
  '      ] },'),
 (' Send your documents early in the week: the portal is slowest in the last days of December."',
  ' If you need to revise, send your documents well before 31 March 2027."'),
 ('a: "31 December 2026, or before assessment is completed, whichever is earlier." }',
  'a: "It was 31 December 2026, or the completion of assessment if that came earlier. It can no longer be filed for that year." }'),
 ('{ q: "Can I still get a refund if I file late?", a: "Yes, if you have a refund due. It can take longer, and the interest on it can be affected." }',
  '{ q: "Can I still get a refund if I file late?", a: "A belated return filed in time can claim a refund. For AY 2026-27 that date has passed. In a case of genuine hardship you can ask for condonation of delay under Section 119(2)(b); the department decides." }'),
 ('Revising on or before 31 December 2026 is free; from 1 January 2027 a fee under Section 234-I applies: ₹1,000 if total income is up to ₹5 lakh, ₹5,000 otherwise. A belated return, for someone who never filed, still closes on 31 December 2026."',
  'From 1 January 2027 a fee under Section 234-I applies: ₹1,000 if total income is up to ₹5 lakh, ₹5,000 otherwise. You can revise only if you have already filed a return for the year."'),
 ('{ q: "Can I file after 31 December 2026?", a: "Not as a belated return. After that date only an updated return (ITR-U) is possible,',
  '{ q: "I never filed for AY 2026-27. Can I file now?", a: "Not as a belated return. Only an updated return (ITR-U) is possible,'),
 ('{ q: "I am owed a refund. What happens if I miss 31 December?", a: "An updated return cannot be used to claim or increase a refund, so a refund for the year is effectively lost once the belated window closes. File the belated return before 31 December." }',
  '{ q: "I am owed a refund but missed 31 December 2026. What can I do?", a: "An updated return cannot be used to claim or increase a refund. The route left is a condonation request under Section 119(2)(b), for genuine hardship, within five years from the end of the assessment year. The department can accept or refuse it." }'),
]
OTHER = {
 IQ: [('a: "Yes. For AY 2026-27, a belated return can be filed until 31 December 2026, or before assessment is completed if that is earlier. A late fee under Section 234F applies: ₹5,000, or ₹1,000 if your total income is ₹5 lakh or less, plus interest on any unpaid tax."',
       'a: "Only up to the belated-return date, which for AY 2026-27 was 31 December 2026. After it, a return already filed can be revised until 31 March 2027 with a fee, and someone who never filed can use an updated return (ITR-U) with additional tax, which cannot claim a refund. See our belated and revised return page."')],
 MX: [('A belated or revised return can be filed by 31 December. The government',
       'A belated return can be filed by 31 December, and a filed return can be revised by 31 March, with a fee after 31 December. The government')],
 CAL: [('    ["31 December", "Belated or revised income tax return, with a late fee", "ITR"],\n',
        '    ["31 December", "Belated income tax return, with a late fee", "ITR"],\n'
        '    ["31 March", "Revised income tax return (a fee applies after 31 December)", "ITR"],\n')],
}
DATES = {"/services/itr-filing": "2027-01-01", "/services/income-tax": "2027-01-01", "/tools/due-date-calendar": "2027-01-01"}

def swap(text, pairs, where):
    for old, new in pairs:
        n = text.count(old)
        if n != 1:
            sys.exit(f"STOP: nothing changed. Found {n} times in {where}: {old[:90]}")
        text = text.replace(old, new)
    return text

out = {}
sp = open(SP, encoding="utf-8").read()
assert sp.count(START) == 1, "belated page entry not found once"
a = sp.index(START); b = sp.index(END, sp.index("faqs: [", a))
out[SP] = sp[:a] + swap(sp[a:b], PAGE, SP) + sp[b:]
for p, pairs in OTHER.items():
    out[p] = swap(open(p, encoding="utf-8").read(), pairs, p)
sm = open(SM, encoding="utf-8").read()
for path, day in DATES.items():
    pat = re.compile(r'(  "%s": ")[0-9-]+(")' % re.escape(path))
    sm = pat.sub(r"\g<1>%s\g<2>" % day, sm) if pat.search(sm) else sm.replace("const CHANGED = {\n", 'const CHANGED = {\n  "%s": "%s",\n' % (path, day), 1)
out[SM] = sm
for p, t in out.items():
    open(p, "w", encoding="utf-8").write(t)
print("OK changed:", ", ".join(out))
