#!/usr/bin/env python3
"""
new-item.py - add an insight to insights/ and link it to the insights it relates to.

Every card in insights/ is one kind of file, an insight, with the same shape:
Insight, Sources, Severity, Limitations, Implication, Links.

Run it with no arguments and it asks one question at a time:

    python3 new-item.py

An AI tool (or you) can pass everything at once:

    python3 new-item.py --title "Most people plan loosely but still keep one fixed booking" --area plan --severity 2 --links I1,I6
    python3 new-item.py --title "..." --source "Survey n=13, Q7" --principles P1,P8

It picks the next free code (I1, I2...), writes insights/I<n>.md from the template, checks that
every code you point at exists, tells you what is still missing, and rebuilds index.html (--no-build to skip).
It never overwrites a file. Needs only Python 3.
"""
import argparse
import importlib.util
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

def find_case(start=None):
    """The project folder: the nearest folder, from `start` (default: the current folder) upwards,
    that has AGENTS.md next to insights/ or work/. Falls back to the folder above this script
    (a copy of this script in the workspace's toolkit/tools/ folder)."""
    p = os.path.abspath(start or os.getcwd())
    while True:
        if os.path.isfile(os.path.join(p, "AGENTS.md")) and (
                os.path.isdir(os.path.join(p, "insights")) or os.path.isdir(os.path.join(p, "work"))):
            return p
        parent = os.path.dirname(p)
        if parent == p:
            break
        p = parent
    legacy = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    if os.path.isdir(os.path.join(legacy, "insights")):
        return legacy
    return None

CASE = None  # set in main() from --project or the current folder


def load_hub():
    spec = importlib.util.spec_from_file_location("export_hub", os.path.join(HERE, "build-report.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def ask(prompt, default=""):
    try:
        v = input("%s%s: " % (prompt, (" [%s]" % default) if default else "")).strip()
    except EOFError:
        sys.exit("\nNo input. Pass all the arguments (see --help) when running non-interactively.")
    return v or default


def ids_of(text):
    return [t for t in re.split(r"[,\s]+", (text or "").upper()) if t]


def next_id(existing):
    nums = [int(re.sub(r"\D", "", i)) for i in existing if re.fullmatch(r"I\d+", i)]
    return "I%d" % ((max(nums) + 1) if nums else 1)


def yaml_str(v):
    return '"%s"' % str(v).replace("\\", "\\\\").replace('"', '\\"')


def template_body():
    """The body of the insight template, without its front matter."""
    t = os.path.join(CASE, "insights", "_templates", "_template-insight.md")
    if not os.path.isfile(t):
        return "## Insight\n\n## Sources\n\n## Severity\n\n## Limitations\n\n## Implication\n\n## Links\n"
    raw = open(t, encoding="utf-8").read()
    m = re.match(r"^---\n.*?\n---\n?", raw, re.S)
    return (raw[m.end():] if m else raw).lstrip("\n")


def main():
    ap = argparse.ArgumentParser(description="Add an insight to insights/ and link it to the insights it relates to.")
    ap.add_argument("--title", help="one sentence: what we learned")
    ap.add_argument("--area", default="", help="topic (optional), for example: onboarding")
    ap.add_argument("--severity", type=int, choices=range(0, 5), help="0 to 4 (see standards/severity-levels.md); leave out if not rated yet")
    ap.add_argument("--resolution", default="open", choices=["open", "fixed", "accepted", "deferred"], help="matters when severity is 3 or 4")
    ap.add_argument("--strength", choices=["strong", "medium", "weak"], help="how well the sources back it (optional)")
    ap.add_argument("--links", help="codes of related insights, separated by commas, for example I1,I6")
    ap.add_argument("--principles", help="design principles it relates to, for example P1,P8")
    ap.add_argument("--source", help="where it comes from, one line (written under Sources)")
    ap.add_argument("--no-build", action="store_true", help="do not rebuild index.html")
    ap.add_argument("--project", "--case", dest="case", default="", help="project folder (default: the project you are standing in)")
    a = ap.parse_args()
    global CASE
    CASE = os.path.abspath(a.case) if a.case else find_case()
    if not CASE:
        sys.exit("Project folder not found. Run inside a project (a folder with AGENTS.md and insights/), or pass --project <path>.")
    interactive = a.title is None

    hub = load_hub()
    _ov, _wk, items, _ref, _ctx = hub.collect(CASE)
    by_id = {p.id: p for p in items}
    pr_path = os.path.join(CASE, "standards", "principle-checks.md")
    principles = hub.parse_principles(open(pr_path, encoding="utf-8").read()) if os.path.isfile(pr_path) else {}

    title = a.title or ask("One sentence: what did we learn?")
    if not title:
        sys.exit("A title is required.")
    if interactive:
        if by_id:
            print("\nExisting insights:")
            for i, p in sorted(by_id.items(), key=lambda kv: hub._natkey(kv[0])):
                print("  %s  %s" % (i, p.title[:90]))
        links = ids_of(ask("Which insights does it link to? (codes, comma separated; Enter to skip)"))
        princ = ids_of(ask("Which principles? (for example P1; Enter to skip)"))
        sev = ask("Severity 0 to 4 (Enter if not rated yet)")
        sev = int(sev) if sev.isdigit() and 0 <= int(sev) <= 4 else None
        source = ask("Where does it come from? (one line; Enter to skip)")
    else:
        links, princ, sev, source = ids_of(a.links), ids_of(a.principles), a.severity, a.source or ""
    bad = [i for i in links if i not in by_id]
    bad += [i for i in princ if i not in principles]
    if bad:
        sys.exit("No such code: %s (insights: %s)" % (", ".join(bad), ", ".join(sorted(by_id, key=hub._natkey)) or "none yet"))

    new_id = next_id(by_id)
    path = os.path.join(CASE, "insights", new_id + ".md")
    if os.path.exists(path):
        sys.exit("File already exists: %s (not overwritten)" % path)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    fm = ["---", 'type: "insight"', "title: %s" % yaml_str(title)]
    if a.area:
        fm.append("area: %s" % yaml_str(a.area))
    fm += ["severity: %s" % (sev if sev is not None else '""'), "resolution: %s" % yaml_str(a.resolution)]
    if a.strength:
        fm.append("strength: %s" % yaml_str(a.strength.capitalize()))
    fm += ["links:"] + ['  - "[[%s]]"' % i for i in links] if links else ["links: []"]
    fm += ["principles:"] + ['  - "%s"' % i for i in princ] if princ else []
    fm += ["aliases: []", "---"]
    body = template_body()
    if source:
        body = re.sub(r"(## Sources\n).*?(?=\n## )", lambda m: m.group(1) + source + "\n", body, count=1, flags=re.S)
    if links:
        body = re.sub(r"(## Links\n).*\Z", lambda m: m.group(1) + "".join("- [[%s]] \u2014 how it relates\n" % i for i in links), body, count=1, flags=re.S)
    open(path, "w", encoding="utf-8").write("\n".join(fm) + "\n" + body)
    rel_path = os.path.relpath(path, CASE)
    print("\nCreated %s  (%s)" % (new_id, rel_path))

    missing = []
    if not links:
        missing.append("not linked to any other insight (links)")
    if not source:
        missing.append("no source yet: fill in the Sources section")
    if sev is None:
        missing.append("no severity yet")
    for m_ in missing:
        print("  Still missing: " + m_)
    print("Open %s to write the content." % rel_path)

    if not a.no_build:
        r = subprocess.run([sys.executable, os.path.join(HERE, "build-report.py"), "--project", CASE], cwd=CASE, capture_output=True, text=True)
        print("index.html: %s" % ("rebuilt" if r.returncode == 0 else "error, rebuild the report with build-report.py"))
        if r.returncode != 0:
            print(r.stderr.strip()[-400:])


if __name__ == "__main__":
    main()
