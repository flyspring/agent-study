"""Five deterministic contract tests. Run with Python 3.10+ in a scratch folder."""
import sqlite3
from dataclasses import dataclass


def receipt():
    # Simulate a remote service that has its own idempotency store.
    server = {}
    journal = {"intent": "report-17", "status": "pending"}

    def issue(key):
        server.setdefault(key, f"R{len(server)+1}")
        raise TimeoutError("ack lost")

    try:
        issue(journal["intent"])
    except TimeoutError:
        journal["status"] = "unknown"
    # A restarted process only has the journal and can query the remote.
    assert journal["status"] == "unknown"
    receipt_id = server.get(journal["intent"])
    if receipt_id:
        journal.update(status="confirmed", receipt=receipt_id)
    assert journal["status"] == "confirmed" and len(server) == 1
    return journal


@dataclass(frozen=True)
class Fact:
    value: str
    start: int
    end: int
    known: int
    superseded: int


def as_of():
    records = [Fact("A", 0, 99, 0, 5),
               Fact("A", 0, 1, 5, 99),
               Fact("B", 1, 99, 5, 99)]

    def lookup(day, known):
        matches = [f.value for f in records
                   if f.start <= day < f.end
                   and f.known <= known < f.superseded]
        if len(matches) != 1:
            raise ValueError("missing or overlapping ownership")
        return matches[0]

    assert lookup(2, 2) == "A" and lookup(2, 5) == "B"
    assert lookup(0, 5) == "A"
    return [lookup(2, t) for t in (2, 5)]


def wake():
    db = sqlite3.connect(":memory:")
    db.executescript("""
    CREATE TABLE job(id INTEGER PRIMARY KEY, rev INT, grant_rev INT, state TEXT);
    INSERT INTO job VALUES (17, 2, 8, 'waiting');
    """)

    def claim(rev, grant):
        with db:
            return db.execute("""
              UPDATE job SET state='claimed'
              WHERE id=17 AND rev=? AND grant_rev=? AND state='waiting'
            """, (rev, grant)).rowcount

    effects = [claim(1, 8), claim(2, 7), claim(2, 8), claim(2, 8)]
    assert effects == [0, 0, 1, 0]
    db.close()
    return effects


def visit():
    db = sqlite3.connect(":memory:")
    result = db.execute("""
WITH booking(id) AS (VALUES (1),(2),(3)),
checkin(bid) AS (VALUES (1),(1),(2)),
per_booking AS (
  SELECT b.id, EXISTS(
    SELECT 1 FROM checkin c WHERE c.bid=b.id
  ) AS arrived FROM booking b
)
SELECT
 (SELECT 1.0*COUNT(c.bid)/COUNT(*)
  FROM booking b LEFT JOIN checkin c ON c.bid=b.id) AS naive,
 1.0*SUM(arrived)/NULLIF(COUNT(*),0) AS correct
FROM per_booking;
    """).fetchone()
    db.close()
    assert result == (.75, 2/3)
    return result


def acceptance():
    # Counterexample: two defective implementations each pass one test.
    cases = [(7, 8, False, False), (8, 8, True, True),
             (8, 8, False, False), (7, 8, True, False)]

    def failed(render):
        return [i for i, (v, current, allowed, expected) in enumerate(cases)
                if render(v, current, allowed) != expected]

    mutants = [lambda v, c, a: a, lambda v, c, a: v == c, lambda *_: False]
    assert all(failed(m) for m in mutants)
    assert not failed(lambda v, c, a: a and v == c)
    return [failed(m) for m in mutants]


if __name__ == "__main__":
    for test in (receipt, as_of, wake, visit, acceptance):
        print(test.__name__, test())
