import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/app.js";

let server;
let base;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test("returns an order by id", async () => {
  const res = await fetch(`${base}/orders/A1002`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, "processing");
});

test("returns 404 for unknown order", async () => {
  const res = await fetch(`${base}/orders/ZZZ`);
  assert.equal(res.status, 404);
});

test("summary counts orders and revenue", async () => {
  const body = await (await fetch(`${base}/summary`)).json();
  assert.equal(body.count, 4);
  assert.equal(body.byStatus.shipped, 2);
  assert.equal(body.revenue, 191.24);
});

test("search finds matching orders", async () => {
  const body = await (await fetch(`${base}/search?q=a100`)).json();
  assert.equal(body.length, 4);
});

test("search escapes HTML in the query", async () => {
  const res = await fetch(`${base}/search?q=<script>x</script>`);
  const html = await res.text();
  assert.ok(!html.includes("<script>"));
});
