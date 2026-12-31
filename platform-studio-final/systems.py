"""Reads the config files and gives System Studio its data.

    python systems.py            checks every file and says what to fix, in plain words
    python systems.py --write    also saves them for opening index.html without Python
    from systems import studio   in the web app: studio.script() is always up to date

Files are read again only when one of them has changed. If a file has a mistake, visitors keep
seeing the last good version of it, so a typing mistake can never break the page.
"""
import json, re, sys, threading
from pathlib import Path
import yaml

HERE = Path(__file__).resolve().parent / "config"
PICTURES = "gate till refund magnifier gauge phone checkout-page device sorter card-digits vault bell truck two-banks slice shop globe".split()
# The words engineers already use, and the shape each one gets.
KINDS = {
    "entry": "load-balancer alb nlb api-gateway gateway ingress waf cdn",
    "service": "api app eks ecs pod container lambda function microservice",
    "job": "batch cron scheduler step-function",
    "cache": "redis memcached elasticache",
    "database": "db rds aurora postgres oracle dynamodb cassandra mongodb sql",
    "storage": "s3 bucket files efs",
    "topic": "kafka sns eventbridge stream",
    "queue": "sqs mq rabbitmq",
    "secret": "hsm kms key certificate secrets-manager",
    "file": "config document",
    "module": "component class library",
    "external": "outside vendor third-party",
}
BOXES = {"region": "account vpc network zone datacenter", "cluster": "eks ecs namespace group service", "data": "database storage", "secure": "locked pci"}
KIND = {w: k for k, ws in KINDS.items() for w in [k, *ws.split()]}
BOX = {w: k for k, ws in BOXES.items() for w in [k, *ws.split()]}
LINKS = "document api event decision page dashboard runbook code".split()
SYSTEM = set("id name full line color place side picture icon explore facts calls tells systems sample boxes parts".split())
PART = set("id name line kind tech at in calls tells color explore facts boxes parts".split())
INSIDE = {"sample", "boxes", "parts", "explore", "facts", "line"}


def words(options):
    return ", ".join(options)


def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", str(name).lower()).strip("-")


def read(path):
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    except yaml.YAMLError as e:
        mark = getattr(e, "problem_mark", None)
        line = f"near line {mark.line + 1}" if mark else "somewhere"
        return None, [f"I cannot read it {line}. Look for a missing bracket or comma, a wrong indent, or words with a comma, colon or question mark that need quotes"]
    except UnicodeDecodeError:
        return None, ["It is not saved as UTF-8 text"]
    if not isinstance(data, dict):
        return None, ["It is empty or not in the right form. Copy _example.yaml and start from there"]
    return data, []


def links(node):
    for way in ("calls", "tells"):
        v = node.get(way) or {}
        if isinstance(v, (list, dict)):
            yield from ((way, str(t)) for t in v)


def common(n, me, bad):
    for way in ("calls", "tells"):
        if n.get(way) is not None and not isinstance(n[way], (list, dict)):
            bad.append(f"{me}: '{way}' should look like [store, cache] or {{ store: saves }}")
        elif isinstance(n.get(way), dict):
            n[way] = {str(k): "" if v is None else str(v) for k, v in n[way].items()}
    if n.get("facts") is not None and not isinstance(n["facts"], dict):
        bad.append(f"{me}: 'facts' should look like {{ Owner: Routing team }}")
    for x in n.get("explore") or []:
        if not isinstance(x, dict) or not x.get("name"):
            bad.append(f"{me}: every link under 'explore' needs a name")
            continue
        x.setdefault("line", "")
        if x.get("kind") and x["kind"] not in LINKS:
            bad.append(f"{me}: the link '{x['name']}' has the kind '{x['kind']}'. Pick one of {words(LINKS)}")
        if x.get("url") and not re.match(r"(https?://|/|#)", str(x["url"])):
            bad.append(f"{me}: the link '{x['name']}' needs a url that starts with https:// or /")
    if n.get("color") and not re.fullmatch(r"#[0-9a-fA-F]{6}", str(n["color"])):
        bad.append(f"{me}: the color should look like \"#12906f\", with the quotes")


def inside(node, me, near, bad, systems=None):
    """Checks boxes and parts, turns everyday words into shapes, and places parts that have no place."""
    parts, boxes = node.get("parts") or [], node.get("boxes") or []
    if not isinstance(parts, list) or not all(isinstance(q, dict) for q in parts):
        return bad.append(f"{me}: 'parts' should be a list, with a dash before each part")
    if not isinstance(boxes, list) or not all(isinstance(q, dict) for q in boxes):
        return bad.append(f"{me}: 'boxes' should be a list, with a dash before each box")
    count, systems = len(bad), systems or near
    for q in boxes + parts:
        if not q.get("name"):
            bad.append(f"{me}: a part or box has no name")
        q["id"] = str(q.get("id") or slug(q.get("name", "")))
    for group, what in ((parts, "parts"), (boxes, "boxes")):
        ids = [q["id"] for q in group]
        for i in sorted({i for i in ids if ids.count(i) > 1}):
            bad.append(f"{me}: two {what} have the id '{i}'")
    box_ids, ids, cells = {b["id"] for b in boxes}, {q["id"] for q in parts}, {}
    for b in boxes:
        kind = str(b.get("kind", "region")).lower()
        if kind not in BOX:
            bad.append(f"{me} > {b.get('name')}: a box cannot be '{kind}'. Pick one of {words(BOXES)}")
        b["kind"] = BOX.get(kind, "region")
        if b.get("in") and b["in"] not in box_ids:
            bad.append(f"{me} > {b.get('name')}: there is no box called '{b['in']}'")
        seen, up = set(), b
        while up and up.get("in"):
            if up["id"] in seen:
                bad.append(f"{me} > {b.get('name')}: this box ends up inside itself"); break
            seen.add(up["id"]); up = next((z for z in boxes if z["id"] == up["in"]), None)
    for q in parts:
        who = f"{me} > {q.get('name')}"
        for x in sorted(set(q) - PART):
            bad.append(f"{who}: I do not know '{x}'. If it is part of a sentence, put the sentence in quotes")
        kind = str(q.get("kind", "service")).lower().replace(" ", "-")
        if kind not in KIND:
            bad.append(f"{who}: I do not know the kind '{kind}'. Pick one of {words(KINDS)}")
        q["kind"] = KIND.get(kind, "service")
        common(q, who, bad)
        for way, t in links(q):
            if t not in ids and t not in near:
                bad.append(f"{who}: {way} '{t}', but nothing has that id")
        if q.get("in") and q["in"] not in box_ids:
            bad.append(f"{who}: there is no box called '{q['in']}'")
        if q.get("at") is not None:
            at = q["at"]
            if not (isinstance(at, list) and len(at) == 2 and all(isinstance(v, int) and 1 <= v <= 12 for v in at)):
                bad.append(f"{who}: 'at' should be a column and a row, like [2, 1]")
            elif tuple(at) in cells:
                bad.append(f"{who}: sits in the same place as {cells[tuple(at)]}")
            else:
                cells[tuple(at)] = q.get("name")
    if parts and len(bad) == count:
        place(parts, boxes)
    for q in parts:
        if q.get("parts"):
            inside(q, f"{me} > {q.get('name')}", systems | ids, bad, systems)


def place(parts, boxes):
    """Finds a good spot for every part that has no 'at': left to right, short lines, boxes that do not overlap."""
    free = [q for q in parts if q.get("at") is None]
    if not free:
        return
    ids = {q["id"]: q for q in parts}
    edges = [(q["id"], t) for q in parts for _, t in links(q) if t in ids and t != q["id"]]
    up = {b["id"]: b.get("in") for b in boxes}

    def chain(b):
        out = []
        while b:
            out.append(b); b = up.get(b)
        return out
    home = {i: chain(q.get("in")) for i, q in ids.items()}
    depth = {parts[0]["id"]: 0}
    for _ in parts:
        for a, b in edges:
            if a in depth and b not in depth:
                depth[b] = depth[a] + 1
    pos = {q["id"]: tuple(q["at"]) for q in parts if q.get("at")}
    for q in free:
        c, r = min(depth.get(q["id"], 1), 4) + 1, 1
        while (c, r) in pos.values():
            r += 1
        pos[q["id"]] = (c, r)
    cols, rows = max(5, max(c for c, _ in pos.values())), max(4, max(r for _, r in pos.values()))

    def cost(p):
        at, total = {v: k for k, v in p.items()}, 0.0
        for a, b in edges:
            dx, dy = p[b][0] - p[a][0], abs(p[b][1] - p[a][1])
            total += (abs(dx) * 2 if dx > 0 else 2.6 if dx == 0 else 6 - 2 * dx) + dy * 2.2 + (1.5 if dx and dy else 0)
            if dy == 0 or dx == 0:
                step = ((dx > 0) - (dx < 0), (p[b][1] > p[a][1]) - (p[b][1] < p[a][1])); c = (p[a][0] + step[0], p[a][1] + step[1])
                while c != p[b]:
                    total += 5 if c in at else 0; c = (c[0] + step[0], c[1] + step[1])
        area = {}
        for i, (c, r) in p.items():
            for b in home[i]:
                x = area.get(b, (c, r, c, r)); area[b] = (min(x[0], c), min(x[1], r), max(x[2], c), max(x[3], r))
        for b, (x0, y0, x1, y1) in area.items():
            total += ((x1 - x0 + 1) * (y1 - y0 + 1)) * .15
            total += sum(60 for i, (c, r) in p.items() if b not in home[i] and x0 <= c <= x1 and y0 <= r <= y1)
        first = p[parts[0]["id"]]
        return total + (first[0] - 1) * 4 + sum((c + r) * .12 + (4 if c < first[0] else 0) for c, r in p.values())

    best, names, moved = cost(pos), [q["id"] for q in free], True
    while moved:
        moved = False
        for i in names:
            for cell in [(c, r) for r in range(1, rows + 1) for c in range(1, cols + 1)]:
                other = next((k for k, v in pos.items() if v == cell), None)
                if other == i or (other and other not in names):
                    continue
                trial = dict(pos); trial[i] = cell
                if other:
                    trial[other] = pos[i]
                value = cost(trial)
                if value < best - 1e-9:
                    pos, best, moved = trial, value, True
    for q in free:
        q["at"] = list(pos[q["id"]])


class Studio:
    def __init__(self, folder=HERE):
        self.folder, self.stamp, self.good, self.data, self.problems, self.lock = Path(folder), None, {}, None, {}, threading.Lock()

    def files(self):
        return [self.folder / "systems.yaml", *sorted(self.folder.glob("architecture/*.yaml"))]

    def load(self):
        with self.lock:
            stamp = tuple((str(f), f.stat().st_mtime_ns, f.stat().st_size) for f in self.files() if f.exists())
            if stamp != self.stamp:
                self.stamp = stamp; self._read()
            if self.data is None:
                raise RuntimeError("systems.yaml has a mistake: " + "; ".join(self.problems.get("systems.yaml", ["it is missing"])))
            return self.data

    def _main(self, c, bad):
        for x in sorted(set(c) - {"name", "line", "explore", "outside", "systems"}):
            bad.append(f"I do not know '{x}' at the top of the file")
        c.setdefault("name", "The platform"); common(c, c["name"], bad)
        if not isinstance(c.get("systems"), list) or not c["systems"]:
            return bad.append("There is no list of systems")
        flat = [q for n in c["systems"] for q in (n.get("systems") or [n])]; top = [n for n in c["systems"] if n.get("systems")]
        everyone = flat + top + (c.get("outside") or []); ids = [str(n.get("id")) for n in everyone]
        for n in everyone:
            me = str(n.get("name") or n.get("id") or "A system with no name")
            for need in ("id", "name"):
                if not n.get(need):
                    bad.append(f"{me}: '{need}' is missing")
            n["id"] = str(n.get("id"))
            if ids.count(n["id"]) > 1:
                bad.append(f"{me}: the id '{n['id']}' is used twice")
            for x in sorted(set(n) - SYSTEM):
                bad.append(f"{me}: I do not know '{x}'. If it is part of a sentence, put the sentence in quotes")
            if n.get("picture") and n["picture"] not in PICTURES:
                bad.append(f"{me}: there is no picture called '{n['picture']}'. Pick one of {words(PICTURES)}")
            if not n.get("color") and n in c["systems"]:
                n["color"] = "#4d6b78"
            common(n, me, bad)
            for way, t in links(n):
                if t not in {q["id"] for q in flat} | {str(q.get("id")) for q in c.get("outside") or []}:
                    bad.append(f"{me}: {way} '{t}', but no system has that id")
        return flat

    def _read(self):
        found, c = {}, None
        raw, bad = read(self.folder / "systems.yaml") if (self.folder / "systems.yaml").exists() else (None, ["The file is missing"])
        flat = self._main(raw, bad) if raw else None
        if bad:
            found["systems.yaml"] = bad
            if "main" not in self.good:
                self.problems = found; return
            raw = json.loads(self.good["main"]); flat = [q for n in raw["systems"] for q in (n.get("systems") or [n])]
        else:
            self.good["main"] = json.dumps(raw)
        near = {n["id"] for n in flat + (raw.get("outside") or [])}; by_id = {n["id"]: n for n in flat}; seen = set()
        for f in self.files()[1:]:
            if f.stem.startswith("_"):
                continue
            name = f"architecture/{f.name}"
            if f.stem not in by_id:
                found[name] = [f"No system in systems.yaml has the id '{f.stem}'. The file name and the id must match"]; continue
            seen.add(f.stem); a, bad = read(f)
            if a:
                for x in sorted(set(a) - INSIDE):
                    bad.append(f"I do not know '{x}' at the start of a line")
                common(a, by_id[f.stem]["name"], bad); inside(a, by_id[f.stem]["name"], near, bad)
            if bad:
                found[name] = bad; a = json.loads(self.good[f.stem]) if f.stem in self.good else None
            else:
                self.good[f.stem] = json.dumps(a)
            by_id[f.stem].update(a or {})
        for n in flat:
            if n["id"] not in seen and n.get("parts"):
                bad = []; inside(n, n["name"], near, bad)
                if bad:
                    found["systems.yaml"] = found.get("systems.yaml", []) + bad; n.pop("parts")
        self.data, self.problems = raw, found
        self.waiting = [n["name"] for n in flat if not n.get("parts")]

    def script(self):
        try:
            data = self.load()
        except RuntimeError:
            data = None  # the page then says the systems are being updated, and the rest of the studio works
        return "window.SYSTEMS = " + json.dumps(data, ensure_ascii=False).replace("<", "\\u003c") + ";"

    def report(self):
        try:
            self.load()
        except RuntimeError:
            pass
        out = []
        for f, bad in self.problems.items():
            out += [f, *(f"  - {b}" for b in bad), ""]
        if not out:
            out = ["All good."]
        if getattr(self, "waiting", None):
            out.append("No architecture yet: " + words(self.waiting))
        return "\n".join(out).rstrip()


studio = Studio()

if __name__ == "__main__":
    print(studio.report())
    if "--write" in sys.argv and not studio.problems:
        (HERE.parent / "static/platform-studio/systems/config.js").write_text(studio.script(), encoding="utf-8"); print("Saved.")
    sys.exit(1 if studio.problems else 0)
