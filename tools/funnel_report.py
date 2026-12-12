#!/usr/bin/env python3
"""Read an Amazon Associates report download and print the funnel per tracking ID.

Python 3, standard library only. The script never talks to Amazon and needs no key:
the owner downloads the report by hand, this reads the file.

    python3 tools/funnel_report.py report.txt
    python3 tools/funnel_report.py report.txt --json dashboard/funnel-data.json
    python3 tools/funnel_report.py samples/sample-associates-report.csv --sample

Output: one table row per tracking ID (clicks, items ordered, items shipped,
earnings, click-to-order rate), a plain-English leak line, and optional JSON for
the dashboard page.
"""

import argparse
import csv
import json
import os
import re
import sys
from datetime import datetime, timezone

# Tracking ID -> the page that carries it. Used only for the label in the output.
PAGES = {
    "maxmoneysix-20": "Hub (front door)",
    "maxmoneysix-20-esp": "Home espresso & coffee",
    "maxmoneysix-20-vac": "Robot vacuums & smart home",
    "maxmoneysix-20-pow": "Portable power & solar",
    "maxmoneysix-20-sec": "Home security & smart cameras",
    "maxmoneysix-20-gen": "Home backup generators",
}

# Amazon has renamed these columns more than once, so accept the names it has used.
ALIASES = {
    "tracking": (
        "tracking id", "tracking ids", "trackingid", "tracking", "store id",
        "storeid", "campaign id", "campaign", "link id",
    ),
    "clicks": (
        "clicks", "click", "product link clicks", "product link click",
        "total clicks", "link clicks", "clicks to amazon",
    ),
    "ordered": (
        "items ordered", "ordered items", "total items ordered", "orders",
        "units ordered", "items ordered total",
    ),
    "shipped": (
        "items shipped", "shipped items", "total items shipped", "items dispatched",
        "dispatched items", "units shipped", "items shipped total",
    ),
    "earnings": (
        "earnings", "total earnings", "commission", "commission income",
        "commissions", "referral fee", "referral fees", "income",
    ),
    "date": ("date", "day", "transaction date"),
}

REQUIRED = ("tracking", "clicks", "ordered", "shipped", "earnings")
LABELS = {
    "tracking": "Tracking ID",
    "clicks": "Clicks",
    "ordered": "Items ordered",
    "shipped": "Items shipped",
    "earnings": "Earnings",
}


def norm(value):
    """Lower-case a header cell and keep only letters and digits."""
    text = str(value or "").replace("\ufeff", "").strip().lower()
    return re.sub(r"[^a-z0-9]+", " ", text).strip()


def number(raw):
    """Turn a report cell into a float. Blank, N/A and '-' count as 0."""
    if raw is None:
        return 0.0
    text = str(raw).strip()
    negative = text.startswith("(") and text.endswith(")")
    text = text.strip("()")
    for junk in ("$", "£", "€", "USD", "usd", "%", ",", " ", "\u00a0"):
        text = text.replace(junk, "")
    if text == "" or text.lower() in ("n/a", "na", "-", "--", "none"):
        return 0.0
    try:
        value = float(text)
    except ValueError:
        return 0.0
    return -value if negative else value


def read_table(path):
    """Return the rows of the file as lists of cells, tabs or commas accepted."""
    if not os.path.exists(path):
        fail("Cannot find the report file: %s" % path)
    with open(path, "r", encoding="utf-8-sig", errors="replace", newline="") as handle:
        text = handle.read()
    if not text.strip():
        fail("The report file is empty: %s" % path)
    first = next((line for line in text.splitlines() if line.strip()), "")
    delimiter = "\t" if first.count("\t") >= first.count(",") else ","
    return list(csv.reader(text.splitlines(), delimiter=delimiter)), delimiter


def locate_columns(rows):
    """Find the header row and the index of every column we need."""
    for index, row in enumerate(rows[:15]):
        cells = [norm(cell) for cell in row]
        found = {}
        for field, names in ALIASES.items():
            for position, cell in enumerate(cells):
                if cell in names and field not in found:
                    found[field] = position
        if "tracking" in found and "clicks" in found:
            return index, found, found and rows[index]
    fail(
        "No header row found. The file must contain a 'Tracking ID' column and a 'Clicks' "
        "column.\nHeaders seen in the first rows: %s" % headers_seen(rows)
    )


def headers_seen(rows):
    for row in rows[:5]:
        if any(str(cell).strip() for cell in row):
            return ", ".join(str(cell).strip() for cell in row if str(cell).strip())
    return "(no text found)"


def fail(message):
    sys.stderr.write("ERROR: %s\n" % message)
    raise SystemExit(2)


def report(path, sample):
    rows, delimiter = read_table(path)
    header_index, columns, header_row = locate_columns(rows)

    missing = [field for field in REQUIRED if field not in columns]
    if missing:
        fail(
            "Missing column%s: %s.\nHeaders found: %s\nWhat this script needs: %s"
            % (
                "" if len(missing) == 1 else "s",
                ", ".join("'%s'" % LABELS[field] for field in missing),
                ", ".join(str(cell).strip() for cell in header_row if str(cell).strip()),
                ", ".join(LABELS[field] for field in REQUIRED),
            )
        )

    totals = {"clicks": 0.0, "ordered": 0.0, "shipped": 0.0, "earnings": 0.0}
    per_id = {}
    dates = []
    data_rows = 0

    for row in rows[header_index + 1:]:
        if not any(str(cell).strip() for cell in row):
            continue
        tracking = ""
        cell = row[columns["tracking"]] if columns["tracking"] < len(row) else ""
        tracking = str(cell).strip()
        if not tracking:
            continue
        data_rows += 1
        key = tracking.lower()
        bucket = per_id.setdefault(
            key,
            {
                "tracking_id": tracking,
                "page": PAGES.get(key, "Not mapped to a page"),
                "clicks": 0.0,
                "ordered": 0.0,
                "shipped": 0.0,
                "earnings": 0.0,
            },
        )
        for field in ("clicks", "ordered", "shipped", "earnings"):
            position = columns[field]
            value = number(row[position]) if position < len(row) else 0.0
            bucket[field] += value
            totals[field] += value
        if "date" in columns:
            position = columns["date"]
            stamp = str(row[position]).strip() if position < len(row) else ""
            if stamp and stamp.lower() not in ("total", "totals"):
                dates.append(stamp)

    ordered_rows = sorted(per_id.values(), key=lambda item: (-item["clicks"], item["tracking_id"]))
    for bucket in ordered_rows:
        bucket["click_to_order"] = (
            round(bucket["ordered"] / bucket["clicks"] * 100.0, 1) if bucket["clicks"] > 0 else None
        )
    totals["click_to_order"] = (
        round(totals["ordered"] / totals["clicks"] * 100.0, 1) if totals["clicks"] > 0 else None
    )

    has_data = bool(ordered_rows) and (totals["clicks"] > 0 or totals["ordered"] > 0)
    payload = {
        "schema": 1,
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "sample": bool(sample),
        "source_file": os.path.basename(path),
        "delimiter": "tab" if delimiter == "\t" else "comma",
        "rows_read": data_rows,
        "period": {"from": min(dates) if dates else None, "to": max(dates) if dates else None},
        "has_data": has_data,
        "rows": ordered_rows,
        "totals": totals,
    }
    return payload


def leak(clicks, ordered):
    """The plain-English line the owner reads first."""
    clicks = int(round(clicks))
    ordered = int(round(ordered))
    orders_word = "order" if ordered == 1 else "orders"
    if clicks == 0 and ordered == 0:
        return "No clicks and no orders in this report."
    if clicks == 0:
        return "0 clicks but %d %s: those came from another page." % (ordered, orders_word)
    if ordered > clicks:
        return "%d clicks, %d %s: more orders than clicks, so some came from other pages." % (
            clicks,
            ordered,
            orders_word,
        )
    if ordered == 0:
        verb = "leaves" if clicks == 1 else "leave"
        return "%d clicks, 0 orders. All %d %s without buying." % (clicks, clicks, verb)
    left = clicks - ordered
    verb = "leaves" if left == 1 else "leave"
    return "%d clicks, %d %s. %d in %d %s without buying." % (
        clicks,
        ordered,
        orders_word,
        left,
        clicks,
        verb,
    )


def rate(value):
    return "n/a" if value is None else "%.1f%%" % value


def print_table(payload):
    rows = payload["rows"]
    if not rows:
        print("No data rows found. The report has a header but no tracking ID rows.")
        return
    print("")
    print("Amazon Associates funnel by tracking ID")
    print("Source: %s   Rows read: %d   Period: %s to %s" % (
        payload["source_file"],
        payload["rows_read"],
        payload["period"]["from"] or "?",
        payload["period"]["to"] or "?",
    ))
    if payload["sample"]:
        print("SAMPLE DATA: these numbers are made up for a test. Do not read them as earnings.")
    print("")
    head = (
        "Tracking ID".ljust(22),
        "Page".ljust(32),
        "Clicks".rjust(7),
        "Ordered".rjust(8),
        "Shipped".rjust(8),
        "Earnings".rjust(10),
        "Click>order".rjust(12),
    )
    print("  ".join(head))
    print("-" * 104)
    for row in rows:
        print("  ".join((
            row["tracking_id"][:22].ljust(22),
            row["page"][:32].ljust(32),
            ("%d" % round(row["clicks"])).rjust(7),
            ("%d" % round(row["ordered"])).rjust(8),
            ("%d" % round(row["shipped"])).rjust(8),
            ("%.2f" % row["earnings"]).rjust(10),
            rate(row["click_to_order"]).rjust(12),
        )))
    total = payload["totals"]
    print("-" * 104)
    print("  ".join((
        "TOTAL".ljust(22),
        "".ljust(32),
        ("%d" % round(total["clicks"])).rjust(7),
        ("%d" % round(total["ordered"])).rjust(8),
        ("%d" % round(total["shipped"])).rjust(8),
        ("%.2f" % total["earnings"]).rjust(10),
        rate(total["click_to_order"]).rjust(12),
    )))
    print("")
    print("Leak: %s" % leak(total["clicks"], total["ordered"]))
    for row in rows:
        if row["clicks"] > 0:
            print("  %-22s %s" % (row["tracking_id"], leak(row["clicks"], row["ordered"])))
    if not payload["has_data"]:
        print("")
        print("No clicks and no orders yet: no rate can be worked out from this report.")
    unmapped = [row["tracking_id"] for row in rows if row["page"] == "Not mapped to a page"]
    if unmapped:
        print("")
        print("Not mapped to a page (add to PAGES in this script): %s" % ", ".join(unmapped))


def main(argv):
    parser = argparse.ArgumentParser(
        description="Turn an Amazon Associates report download into a funnel table."
    )
    parser.add_argument("report", help="the report file you downloaded (.txt, .csv or .tsv)")
    parser.add_argument("--json", metavar="PATH", help="also write JSON for dashboard/index.html")
    parser.add_argument(
        "--sample",
        action="store_true",
        help="mark the output as fake numbers, so the dashboard shows a sample warning",
    )
    args = parser.parse_args(argv)

    payload = report(args.report, args.sample)
    print_table(payload)

    if args.json:
        folder = os.path.dirname(os.path.abspath(args.json))
        os.makedirs(folder, exist_ok=True)
        with open(args.json, "w", encoding="utf-8") as handle:
            json.dump(payload, handle, indent=2, ensure_ascii=False)
            handle.write("\n")
        print("")
        print("Wrote %s" % args.json)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
