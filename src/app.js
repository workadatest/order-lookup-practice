import express from "express";
import _ from "lodash";
import { orders } from "./orders.js";

export const app = express();

app.get("/orders/:id", (req, res) => {
  const order = _.find(orders, { id: req.params.id });
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

app.get("/summary", (req, res) => {
  const byStatus = _.countBy(orders, "status");
  const revenue = _.round(_.sumBy(orders, "total"), 2);
  res.json({ count: orders.length, byStatus, revenue });
});

app.get("/search", (req, res) => {
  const q = String(req.query.q ?? "");
  const hits = orders.filter((o) => o.id.includes(q.toUpperCase()));
  if (hits.length === 0) {
    return res.send(`<p>No orders found for: ${_.escape(q)}</p>`);
  }
  res.json(hits);
});
