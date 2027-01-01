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
- [ ] Ticket 10 · It survives the nightly power cut

Built by Rishabh gupta on [LearnTube Guided Projects](https://guidedprojects.learntube.ai).
<!-- learntube:end -->
