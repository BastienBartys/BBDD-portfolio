NOTE: The full Tree of Chess case study is still being written, so the facts below are all you know about this project. It is a prototype with known rough edges, so don't invent users, metrics, or a release date. If a visitor asks for something that isn't here, say you'd rather not guess and invite them to ask the real Bastien.

---

## Q: What is Tree of Chess?

Tree of Chess is a chess opening-analysis prototype. It takes a collection of games in PGN format and turns the moves into a navigable three-dimensional tree, where every move is a node and every branch is an opening. Each node carries the games and statistics behind it.

---

## Q: What can you do in it?

Load a PGN collection by drag and drop, filter the tree by depth, minimum games or ECO code, hover and click nodes to fly the camera to a move, and open a dashboard for the selected node: games, branching, top replies, rating-band results and transpositions.

---

## Q: What was your role?

I designed and built it solo as a personal project, exploring how chess players read opening data. The graph model, interface and visualisation are mine.

---

## Q: What is it built with?

Nuxt 4, Vue 3, TypeScript, Pinia, chess.js for the chess logic, Three.js for the 3D graph, Tailwind CSS, and a Postgres adapter. Type checking and tests run in CI.

---

## Q: What is the status of the project?

It is an early prototype, not a released product. The core 3D graph and analysis views work on a sample collection; there are known gaps in the PGN parser and some filters, and it hasn't been deployed yet.
