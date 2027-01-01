# TableTurn

The waitlist and the floor of one restaurant branch, Baner: 22 tables (ten twos, eight fours, four sixes) in the
Window, Garden and Indoor sections. Parties join the list with a quoted wait, are seated, leave, and the table is
cleared for the next party.

## Running it

All you need is Docker. From this folder:

    docker compose build
    docker compose up -d

The floor then answers on port 8080, from this machine and from the kitchen's: for example
`http://<till PC's IP>:8080/branches/Baner/tables`. `http://localhost:8080/healthz` says `{"status":"ok"}` once the
database is reachable, and the API docs are at `http://localhost:8080/docs`.

- **The data** lives on the `mongo-data` volume, so `docker compose down` and `docker compose up -d` keep every party.
  (`docker compose down -v` would delete it.)
- **After a power cut or a reboot** both containers start again by themselves (`restart: unless-stopped`), as long as
  Docker itself starts with the machine: in Docker Desktop, turn on "Start Docker Desktop when you sign in".
- **Logs** go to stdout, one line per request and per event, never a phone number: `docker compose logs app`.

## Settings

Every setting is in `.env.example`. To change one, copy the file to `.env` (it stays out of git and out of the
image), change the line, and run `docker compose up -d` again. (`docker compose restart` would keep the old values.)

| Setting | Default | Meaning |
|---|---|---|
| `DEFAULT_QUOTE_MINUTES` | `40` | The wait a party is quoted when it joins |
| `SMALL_PARTY_UPGRADE` | `when_nobody_larger_waits` | When a smaller party may take a larger table (`never`, `always`) |
| `MONGODB_URI` | the `mongo` service | Where the data lives |
| `SEED_DIR` | `/app/seed` | The folder with `tables.csv` |
| `HOST`, `PORT` | `0.0.0.0`, `8080` | Where the app listens inside its container |

For example, a 30-minute quote: put `DEFAULT_QUOTE_MINUTES=30` in `.env`, run `docker compose up -d`, and
`curl http://localhost:8080/settings` shows `"defaultQuoteMinutes":30`. No image is rebuilt.

## One party, from the door to the bill

The Kulkarnis arrive, six people; they join the list and get a number:

    curl -X POST http://localhost:8080/waitlist -H "content-type: application/json" -d '{"name":"Kulkarni","covers":6}'

    {"partyId":"W001","name":"Kulkarni","covers":6,"position":1,"joinedAt":"2026-09-27T19:10:00Z","quotedMinutes":40,"quotedAt":"2026-09-27T19:10:00Z"}

Their entry shows the wait they were quoted:

    curl http://localhost:8080/parties/W001

A six-top is free; they are seated at T20 (the real wait is stamped now):

    curl -X POST http://localhost:8080/seatings -H "content-type: application/json" -d '{"partyId":"W001","table":"T20"}'

    {"seatingId":"S001","partyId":"W001","table":"T20","seatedAt":"2026-09-27T19:57:00Z","waitedMinutes":47}

They leave; the table is uncleared until someone wipes it:

    curl -X POST http://localhost:8080/seatings/S001/leave

The table is cleared; the turn the table earned is stamped and T20 is free again:

    curl -X POST http://localhost:8080/seatings/S001/clear

    {"seatingId":"S001","table":"T20","turnMinutes":83,"clearedAt":"2026-09-27T21:26:00Z"}

`curl http://localhost:8080/parties/W001` now shows the whole history: joined, quoted, seated, left, cleared.

<!-- learntube:start -->
---

[![tests](https://github.com/rishabh2005-gupta/tableturn-mern/actions/workflows/tests.yml/badge.svg)](https://github.com/rishabh2005-gupta/tableturn-mern/actions/workflows/tests.yml)

### Progress

- [x] Ticket 1 · The floor, as something you can look at
- [x] Ticket 2 · A party joins the list
- [x] Ticket 3 · The wait you quote, and the wait they actually have
- [x] Ticket 4 · Three ways to say no
- [x] Ticket 5 · The table turns
- [x] Ticket 6 · A board nobody can wipe
- [x] Ticket 7 · One file becomes an app
- [x] Ticket 8 · The rule table, and then the rule changes
- [x] Ticket 9 · It runs on the machine by the till
- [x] Ticket 10 · It survives the nightly power cut

Built by Rishabh gupta on [LearnTube Guided Projects](https://guidedprojects.learntube.ai).
<!-- learntube:end -->
